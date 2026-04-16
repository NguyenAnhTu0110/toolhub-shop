# ToolHub Shop - Backend Phase 1 Database Design

This document defines the MySQL 8.0 data model for the Java 17 + Spring Boot 3 backend.
It is derived from the current frontend modules and the required backend scope:

- Auth + JWT + social login
- User and role management
- Product catalog, category, specs, review, inventory
- Cart and order lifecycle
- AI chatbot, AI smart search, AI admin insights

## 1. Design Principles

- Use `BIGINT` primary keys with auto increment for core transactional tables.
- Use `UUID` columns only where external correlation is useful, such as chat sessions or public order references.
- Store money as `DECIMAL(15,2)`.
- Store AI payloads and dynamic filters in MySQL `JSON`.
- Keep order shipping data as a snapshot so historical orders are never broken when a user edits an address later.
- Keep product specs flexible with key-value rows instead of hardcoding tool-specific columns.

## 2. Core Enums

Recommended Java enums and DB values:

- `RoleName`: `GUEST`, `CUSTOMER`, `ADMIN`
- `UserStatus`: `ACTIVE`, `INACTIVE`, `LOCKED`
- `AuthProvider`: `LOCAL`, `GOOGLE`, `FACEBOOK`
- `ProductStatus`: `DRAFT`, `ACTIVE`, `OUT_OF_STOCK`, `DISCONTINUED`
- `InventoryTransactionType`: `IMPORT`, `EXPORT`, `ADJUSTMENT`, `ORDER_RESERVE`, `ORDER_RELEASE`
- `CartStatus`: `ACTIVE`, `CONVERTED`, `ABANDONED`
- `OrderStatus`: `PENDING`, `CONFIRMED`, `PAID`, `PROCESSING`, `SHIPPING`, `COMPLETED`, `CANCELLED`, `REFUNDED`
- `PaymentMethod`: `COD`, `VNPAY`, `MOMO`, `PAYPAL`, `BANK_TRANSFER`
- `PaymentStatus`: `PENDING`, `SUCCESS`, `FAILED`, `REFUNDED`
- `ShipmentStatus`: `PENDING`, `PICKED_UP`, `IN_TRANSIT`, `DELIVERED`, `FAILED`
- `ChatRole`: `SYSTEM`, `USER`, `ASSISTANT`
- `InsightType`: `REVENUE_ANALYSIS`, `INVENTORY_ADVICE`, `BUSINESS_QA`

## 3. Entity Relationship Overview

High-level relationships:

- `User` many-to-many `Role`
- `User` one-to-many `SocialAccount`, `RefreshToken`, `UserAddress`, `Order`, `ProductReview`, `ChatConversation`, `AiSearchLog`
- `Category` self-referencing one-to-many
- `Brand` one-to-many `Product`
- `Category` one-to-many `Product`
- `Product` one-to-many `ProductImage`, `ProductSpecification`, `ProductReview`, `InventoryTransaction`
- `Product` one-to-one `Inventory`
- `Cart` one-to-many `CartItem`
- `Order` one-to-many `OrderItem`, `OrderStatusHistory`, `Payment`, `Shipment`
- `ChatConversation` one-to-many `ChatMessage`

## 4. Tables / Entities

### 4.1 `roles`

Purpose: system roles for Spring Security authorization.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | Internal key |
| `name` | VARCHAR(50) | UNIQUE, NOT NULL | `GUEST`, `CUSTOMER`, `ADMIN` |
| `description` | VARCHAR(255) | NULL | Optional |
| `created_at` | DATETIME | NOT NULL | Audit |

JPA:
- `Role` has `@ManyToMany(mappedBy = "roles") Set<User> users`

### 4.2 `users`

Purpose: base user account, both customer and admin.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | Internal key |
| `uuid` | CHAR(36) | UNIQUE, NOT NULL | Public-safe identifier |
| `email` | VARCHAR(150) | UNIQUE, NOT NULL | Login username |
| `password_hash` | VARCHAR(255) | NULL | Null for pure social login accounts |
| `full_name` | VARCHAR(150) | NOT NULL | Display name |
| `phone` | VARCHAR(20) | NULL | Contact number |
| `avatar_url` | VARCHAR(500) | NULL | Profile image |
| `status` | VARCHAR(20) | NOT NULL | `ACTIVE`, `LOCKED`, ... |
| `email_verified` | BIT | NOT NULL | Default false |
| `last_login_at` | DATETIME | NULL | Audit |
| `created_at` | DATETIME | NOT NULL | Audit |
| `updated_at` | DATETIME | NOT NULL | Audit |
| `deleted` | BIT | NOT NULL | Soft delete flag |

JPA:
- `@ManyToMany` with `Role` via `user_roles`
- `@OneToMany` to `SocialAccount`, `RefreshToken`, `UserAddress`, `Order`, `ProductReview`, `ChatConversation`, `AiSearchLog`

### 4.3 `user_roles`

Purpose: join table between users and roles.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `user_id` | BIGINT | PK, FK -> users.id | |
| `role_id` | BIGINT | PK, FK -> roles.id | |

Indexes:
- PK `(user_id, role_id)`
- Index `(role_id)`

### 4.4 `social_accounts`

Purpose: map one user to multiple OAuth providers.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `user_id` | BIGINT | FK -> users.id, NOT NULL | Owner user |
| `provider` | VARCHAR(30) | NOT NULL | `GOOGLE`, `FACEBOOK` |
| `provider_user_id` | VARCHAR(150) | NOT NULL | ID from provider |
| `provider_email` | VARCHAR(150) | NULL | Useful for reconciliation |
| `access_token` | TEXT | NULL | Optional, encrypt if stored |
| `refresh_token` | TEXT | NULL | Optional, encrypt if stored |
| `created_at` | DATETIME | NOT NULL | Audit |
| `updated_at` | DATETIME | NOT NULL | Audit |

Unique index:
- `(provider, provider_user_id)`

### 4.5 `refresh_tokens`

Purpose: JWT refresh token persistence and revocation.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `user_id` | BIGINT | FK -> users.id, NOT NULL | Token owner |
| `token` | VARCHAR(500) | UNIQUE, NOT NULL | Stored hashed if possible |
| `expires_at` | DATETIME | NOT NULL | Expiry |
| `revoked` | BIT | NOT NULL | Token invalidation |
| `device_info` | VARCHAR(255) | NULL | Browser/device |
| `ip_address` | VARCHAR(45) | NULL | IPv4/IPv6 |
| `created_at` | DATETIME | NOT NULL | Audit |

### 4.6 `user_addresses`

Purpose: reusable customer addresses.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `user_id` | BIGINT | FK -> users.id, NOT NULL | Owner |
| `receiver_name` | VARCHAR(150) | NOT NULL | Shipment receiver |
| `receiver_phone` | VARCHAR(20) | NOT NULL | |
| `province` | VARCHAR(100) | NOT NULL | |
| `district` | VARCHAR(100) | NOT NULL | |
| `ward` | VARCHAR(100) | NOT NULL | |
| `street_address` | VARCHAR(255) | NOT NULL | |
| `postal_code` | VARCHAR(20) | NULL | |
| `is_default` | BIT | NOT NULL | Default address |
| `created_at` | DATETIME | NOT NULL | Audit |
| `updated_at` | DATETIME | NOT NULL | Audit |

### 4.7 `brands`

Purpose: product manufacturer or brand like Bosch, Makita, Dewalt.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `name` | VARCHAR(120) | UNIQUE, NOT NULL | |
| `slug` | VARCHAR(140) | UNIQUE, NOT NULL | SEO key |
| `logo_url` | VARCHAR(500) | NULL | |
| `country` | VARCHAR(100) | NULL | |
| `active` | BIT | NOT NULL | |
| `created_at` | DATETIME | NOT NULL | |
| `updated_at` | DATETIME | NOT NULL | |

### 4.8 `categories`

Purpose: product category tree.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `parent_id` | BIGINT | FK -> categories.id, NULL | Supports tree structure |
| `name` | VARCHAR(150) | NOT NULL | |
| `slug` | VARCHAR(180) | UNIQUE, NOT NULL | |
| `description` | TEXT | NULL | |
| `image_url` | VARCHAR(500) | NULL | |
| `display_order` | INT | NOT NULL | For menu ordering |
| `active` | BIT | NOT NULL | |
| `created_at` | DATETIME | NOT NULL | |
| `updated_at` | DATETIME | NOT NULL | |

JPA:
- `@ManyToOne Category parent`
- `@OneToMany(mappedBy = "parent") List<Category> children`

### 4.9 `products`

Purpose: core product catalog.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `uuid` | CHAR(36) | UNIQUE, NOT NULL | Public-safe identifier |
| `category_id` | BIGINT | FK -> categories.id, NOT NULL | |
| `brand_id` | BIGINT | FK -> brands.id, NULL | |
| `sku` | VARCHAR(80) | UNIQUE, NOT NULL | Stock keeping unit |
| `name` | VARCHAR(200) | NOT NULL | |
| `slug` | VARCHAR(220) | UNIQUE, NOT NULL | SEO key |
| `short_description` | VARCHAR(500) | NULL | Listing card text |
| `description` | LONGTEXT | NULL | Detail page content |
| `price` | DECIMAL(15,2) | NOT NULL | Selling price |
| `original_price` | DECIMAL(15,2) | NULL | For sale UI |
| `status` | VARCHAR(30) | NOT NULL | `ACTIVE`, `DRAFT`, ... |
| `warranty_months` | INT | NULL | |
| `weight_kg` | DECIMAL(10,2) | NULL | |
| `thumbnail_url` | VARCHAR(500) | NULL | |
| `avg_rating` | DECIMAL(3,2) | NOT NULL | Denormalized for fast read |
| `review_count` | INT | NOT NULL | Denormalized for fast read |
| `sold_count` | INT | NOT NULL | Useful for best seller ranking |
| `created_at` | DATETIME | NOT NULL | |
| `updated_at` | DATETIME | NOT NULL | |
| `created_by` | BIGINT | FK -> users.id, NULL | Admin creator |
| `updated_by` | BIGINT | FK -> users.id, NULL | Admin updater |

Indexes:
- `(category_id, status)`
- `(brand_id, status)`
- `(price)`
- Fulltext on `(name, short_description, description)` if needed

JPA:
- `@ManyToOne Category category`
- `@ManyToOne Brand brand`
- `@OneToMany` to `ProductImage`, `ProductSpecification`, `ProductReview`, `InventoryTransaction`
- `@OneToOne(mappedBy = "product") Inventory inventory`

### 4.10 `product_images`

Purpose: gallery for product detail page.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `product_id` | BIGINT | FK -> products.id, NOT NULL | |
| `image_url` | VARCHAR(500) | NOT NULL | |
| `alt_text` | VARCHAR(255) | NULL | |
| `is_primary` | BIT | NOT NULL | Main image |
| `sort_order` | INT | NOT NULL | Gallery ordering |
| `created_at` | DATETIME | NOT NULL | |

### 4.11 `product_specifications`

Purpose: flexible machine/tool specs such as power, voltage, speed, material.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `product_id` | BIGINT | FK -> products.id, NOT NULL | |
| `spec_key` | VARCHAR(100) | NOT NULL | Example: `power` |
| `spec_label` | VARCHAR(150) | NOT NULL | Example: `Power` |
| `spec_value` | VARCHAR(255) | NOT NULL | Example: `550W` |
| `unit` | VARCHAR(30) | NULL | Optional |
| `sort_order` | INT | NOT NULL | UI ordering |

Unique suggestion:
- `(product_id, spec_key)`

### 4.12 `inventory`

Purpose: current stock position by product.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `product_id` | BIGINT | UNIQUE, FK -> products.id, NOT NULL | One row per product |
| `quantity_on_hand` | INT | NOT NULL | Current physical stock |
| `quantity_reserved` | INT | NOT NULL | Reserved by pending orders |
| `reorder_level` | INT | NOT NULL | Threshold for AI/admin alerts |
| `warehouse_location` | VARCHAR(120) | NULL | Optional |
| `updated_at` | DATETIME | NOT NULL | |

Computed service rule:
- `available = quantity_on_hand - quantity_reserved`

### 4.13 `inventory_transactions`

Purpose: immutable stock movement log.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `product_id` | BIGINT | FK -> products.id, NOT NULL | |
| `order_id` | BIGINT | FK -> orders.id, NULL | Related order if any |
| `type` | VARCHAR(30) | NOT NULL | `IMPORT`, `EXPORT`, ... |
| `quantity` | INT | NOT NULL | Positive quantity delta meaning is defined by type |
| `before_quantity` | INT | NOT NULL | Audit |
| `after_quantity` | INT | NOT NULL | Audit |
| `note` | VARCHAR(255) | NULL | Reason |
| `created_by` | BIGINT | FK -> users.id, NULL | Admin/system actor |
| `created_at` | DATETIME | NOT NULL | |

### 4.14 `product_reviews`

Purpose: rating and review for product detail page.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `product_id` | BIGINT | FK -> products.id, NOT NULL | |
| `user_id` | BIGINT | FK -> users.id, NOT NULL | Reviewer |
| `order_item_id` | BIGINT | FK -> order_items.id, NULL | Verifies purchase |
| `rating` | TINYINT | NOT NULL | 1..5 |
| `title` | VARCHAR(150) | NULL | |
| `comment` | TEXT | NULL | |
| `approved` | BIT | NOT NULL | Moderation |
| `created_at` | DATETIME | NOT NULL | |
| `updated_at` | DATETIME | NOT NULL | |

Business rule:
- Usually one review per user per product, or one review per delivered order item depending on strategy.

### 4.15 `carts`

Purpose: shopping cart for logged-in customer or guest session.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `user_id` | BIGINT | FK -> users.id, NULL | Null for guest cart |
| `guest_session_id` | VARCHAR(100) | NULL | Browser/session key |
| `status` | VARCHAR(20) | NOT NULL | `ACTIVE`, `CONVERTED`, `ABANDONED` |
| `expired_at` | DATETIME | NULL | Guest cart expiration |
| `created_at` | DATETIME | NOT NULL | |
| `updated_at` | DATETIME | NOT NULL | |

Recommended rule:
- At most one active cart per `(user_id)` or `(guest_session_id)`.

### 4.16 `cart_items`

Purpose: selected products in cart.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `cart_id` | BIGINT | FK -> carts.id, NOT NULL | |
| `product_id` | BIGINT | FK -> products.id, NOT NULL | |
| `quantity` | INT | NOT NULL | Must be > 0 |
| `unit_price` | DECIMAL(15,2) | NOT NULL | Snapshot from product at add time |
| `created_at` | DATETIME | NOT NULL | |
| `updated_at` | DATETIME | NOT NULL | |

Unique index:
- `(cart_id, product_id)`

### 4.17 `orders`

Purpose: customer order header.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `order_code` | VARCHAR(30) | UNIQUE, NOT NULL | Public order reference |
| `user_id` | BIGINT | FK -> users.id, NOT NULL | Customer |
| `cart_id` | BIGINT | FK -> carts.id, NULL | Source cart |
| `status` | VARCHAR(30) | NOT NULL | `PENDING`, `SHIPPING`, ... |
| `payment_method` | VARCHAR(30) | NOT NULL | `COD`, `PAYPAL`, ... |
| `payment_status` | VARCHAR(30) | NOT NULL | Convenience snapshot |
| `subtotal_amount` | DECIMAL(15,2) | NOT NULL | |
| `discount_amount` | DECIMAL(15,2) | NOT NULL | |
| `shipping_fee` | DECIMAL(15,2) | NOT NULL | |
| `total_amount` | DECIMAL(15,2) | NOT NULL | |
| `customer_note` | VARCHAR(500) | NULL | |
| `placed_at` | DATETIME | NOT NULL | |
| `completed_at` | DATETIME | NULL | |
| `cancelled_at` | DATETIME | NULL | |
| `created_at` | DATETIME | NOT NULL | |
| `updated_at` | DATETIME | NOT NULL | |

JPA:
- `@ManyToOne User user`
- `@OneToMany` to `OrderItem`, `OrderStatusHistory`, `Payment`, `Shipment`
- `@OneToOne` to `OrderAddressSnapshot`

### 4.18 `order_items`

Purpose: product lines inside an order.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `order_id` | BIGINT | FK -> orders.id, NOT NULL | |
| `product_id` | BIGINT | FK -> products.id, NOT NULL | |
| `product_name` | VARCHAR(200) | NOT NULL | Snapshot |
| `product_sku` | VARCHAR(80) | NOT NULL | Snapshot |
| `product_thumbnail_url` | VARCHAR(500) | NULL | Snapshot |
| `unit_price` | DECIMAL(15,2) | NOT NULL | Snapshot |
| `quantity` | INT | NOT NULL | |
| `line_total` | DECIMAL(15,2) | NOT NULL | |

### 4.19 `order_address_snapshots`

Purpose: freeze shipping data at checkout time.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `order_id` | BIGINT | UNIQUE, FK -> orders.id, NOT NULL | |
| `receiver_name` | VARCHAR(150) | NOT NULL | |
| `receiver_phone` | VARCHAR(20) | NOT NULL | |
| `province` | VARCHAR(100) | NOT NULL | |
| `district` | VARCHAR(100) | NOT NULL | |
| `ward` | VARCHAR(100) | NOT NULL | |
| `street_address` | VARCHAR(255) | NOT NULL | |
| `postal_code` | VARCHAR(20) | NULL | |

### 4.20 `order_status_histories`

Purpose: track every order state change for admin and customer timeline.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `order_id` | BIGINT | FK -> orders.id, NOT NULL | |
| `from_status` | VARCHAR(30) | NULL | |
| `to_status` | VARCHAR(30) | NOT NULL | |
| `changed_by` | BIGINT | FK -> users.id, NULL | Admin or system |
| `note` | VARCHAR(255) | NULL | |
| `changed_at` | DATETIME | NOT NULL | |

### 4.21 `payments`

Purpose: payment transaction attempts for an order.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `order_id` | BIGINT | FK -> orders.id, NOT NULL | |
| `provider` | VARCHAR(50) | NOT NULL | COD, PayPal, VNPay, ... |
| `provider_txn_id` | VARCHAR(150) | NULL | External reference |
| `method` | VARCHAR(30) | NOT NULL | Mirrors enum |
| `status` | VARCHAR(30) | NOT NULL | `PENDING`, `SUCCESS`, ... |
| `amount` | DECIMAL(15,2) | NOT NULL | |
| `paid_at` | DATETIME | NULL | |
| `raw_response_json` | JSON | NULL | Gateway debug/audit |
| `created_at` | DATETIME | NOT NULL | |

### 4.22 `shipments`

Purpose: delivery tracking.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `order_id` | BIGINT | FK -> orders.id, NOT NULL | |
| `carrier_name` | VARCHAR(100) | NULL | Delivery partner |
| `tracking_number` | VARCHAR(120) | NULL | |
| `status` | VARCHAR(30) | NOT NULL | `IN_TRANSIT`, `DELIVERED`, ... |
| `shipped_at` | DATETIME | NULL | |
| `delivered_at` | DATETIME | NULL | |
| `note` | VARCHAR(255) | NULL | |
| `created_at` | DATETIME | NOT NULL | |
| `updated_at` | DATETIME | NOT NULL | |

## 5. AI Module Tables

### 5.1 `chat_conversations`

Purpose: one chat thread between user and AI assistant.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `uuid` | CHAR(36) | UNIQUE, NOT NULL | Public conversation id |
| `user_id` | BIGINT | FK -> users.id, NULL | Null allowed for guest chat |
| `title` | VARCHAR(200) | NULL | Generated summary |
| `model_name` | VARCHAR(100) | NOT NULL | `gpt-4.1`, `gemini-2.5`, etc. |
| `streaming_enabled` | BIT | NOT NULL | For SSE/WebFlux chat |
| `created_at` | DATETIME | NOT NULL | |
| `updated_at` | DATETIME | NOT NULL | |

### 5.2 `chat_messages`

Purpose: store every turn in a conversation.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `conversation_id` | BIGINT | FK -> chat_conversations.id, NOT NULL | |
| `role` | VARCHAR(20) | NOT NULL | `SYSTEM`, `USER`, `ASSISTANT` |
| `content` | LONGTEXT | NOT NULL | Message body |
| `tokens_in` | INT | NULL | Usage tracking |
| `tokens_out` | INT | NULL | Usage tracking |
| `latency_ms` | INT | NULL | AI response time |
| `created_at` | DATETIME | NOT NULL | |

### 5.3 `ai_search_logs`

Purpose: audit AI smart search and improve prompts over time.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `user_id` | BIGINT | FK -> users.id, NULL | Search actor |
| `raw_query` | VARCHAR(500) | NOT NULL | Example: `may khoan pin duoi 2 trieu` |
| `normalized_query` | VARCHAR(500) | NULL | Cleaned version |
| `parsed_filters_json` | JSON | NULL | price range, category, brand |
| `generated_sql` | TEXT | NULL | For debug/audit only |
| `result_count` | INT | NOT NULL | Search output size |
| `success` | BIT | NOT NULL | Did AI parse correctly |
| `error_message` | VARCHAR(500) | NULL | Failure details |
| `created_at` | DATETIME | NOT NULL | |

Security note:
- Do not execute raw LLM SQL directly. Convert AI output into validated structured filters first.

### 5.4 `ai_insight_reports`

Purpose: store AI analysis for admin dashboard and inventory advice.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BIGINT | PK | |
| `requested_by` | BIGINT | FK -> users.id, NOT NULL | Admin user |
| `insight_type` | VARCHAR(50) | NOT NULL | Revenue, inventory, business QA |
| `source_payload_json` | JSON | NOT NULL | Aggregated SQL data sent to AI |
| `prompt_text` | LONGTEXT | NOT NULL | Final prompt for reproducibility |
| `model_name` | VARCHAR(100) | NOT NULL | AI model used |
| `result_json` | JSON | NOT NULL | Structured response for frontend |
| `created_at` | DATETIME | NOT NULL | |

## 6. Recommended JPA Entity Core Set

For the first backend milestone, implement these entities first:

- `User`
- `Role`
- `SocialAccount`
- `RefreshToken`
- `UserAddress`
- `Brand`
- `Category`
- `Product`
- `ProductImage`
- `ProductSpecification`
- `Inventory`
- `InventoryTransaction`
- `Cart`
- `CartItem`
- `Order`
- `OrderItem`
- `OrderAddressSnapshot`
- `OrderStatusHistory`
- `Payment`
- `Shipment`
- `ProductReview`
- `ChatConversation`
- `ChatMessage`
- `AiSearchLog`
- `AiInsightReport`

## 7. Example JPA Mapping Skeletons

```java
@Entity
@Table(name = "users")
public class User extends AuditableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 36)
    private String uuid;

    @Column(nullable = false, unique = true, length = 150)
    private String email;

    @Column(name = "password_hash", length = 255)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private UserStatus status;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "user_roles",
        joinColumns = @JoinColumn(name = "user_id"),
        inverseJoinColumns = @JoinColumn(name = "role_id")
    )
    private Set<Role> roles = new HashSet<>();
}
```

```java
@Entity
@Table(name = "products")
public class Product extends AuditableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "brand_id")
    private Brand brand;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProductSpecification> specifications = new ArrayList<>();

    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private Inventory inventory;
}
```

```java
@Entity
@Table(name = "orders")
public class Order extends AuditableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private OrderStatus status;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();

    @OneToOne(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private OrderAddressSnapshot shippingAddress;
}
```

## 8. Indexing Recommendations

Add indexes early for these access patterns:

- `users(email)`
- `social_accounts(provider, provider_user_id)`
- `products(category_id, status)`
- `products(brand_id, status)`
- `products(price)`
- `inventory(product_id)`
- `orders(user_id, status, created_at)`
- `order_items(order_id)`
- `cart_items(cart_id, product_id)`
- `chat_messages(conversation_id, created_at)`
- `ai_search_logs(user_id, created_at)`

## 9. Phase 1 Result

This schema is enough to support:

- JWT auth and role-based access
- local and social login
- product CRUD + category + brand + specs + inventory
- cart and checkout flow
- order management and tracking
- product review flow
- AI chatbot history persistence
- AI smart search logging and auditability
- AI admin insight storage in structured JSON

Next phase should define DTOs and REST endpoints on top of this schema.
