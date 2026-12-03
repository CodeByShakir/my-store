from uuid import uuid4

from fastapi.testclient import TestClient

from my_store_api.main import app

client = TestClient(app)


def test_health_and_static_images() -> None:
    health = client.get("/health")
    assert health.status_code == 200
    assert health.json() == {"status": "ok", "database": "connected"}

    img = client.get("/static/images/categories/rice.jpg")
    assert img.status_code == 200

    placeholder = client.get("/static/images/categories/placeholder.jpg")
    assert placeholder.status_code == 200


def test_seeded_read_endpoints() -> None:
    categories = client.get("/categories")
    assert categories.status_code == 200
    assert len(categories.json()) >= 11

    suppliers = client.get("/suppliers")
    assert suppliers.status_code == 200
    assert len(suppliers.json()) >= 14

    products = client.get("/products", params={"limit": 5})
    assert products.status_code == 200
    assert len(products.json()) == 5

    orders = client.get("/orders", params={"limit": 5})
    assert orders.status_code == 200
    orders_data = orders.json()
    assert len(orders_data) == 5

    order_id = orders_data[0]["order_id"]
    detail = client.get(f"/orders/{order_id}")
    assert detail.status_code == 200
    assert "items" in detail.json()


def test_category_crud_and_soft_delete() -> None:
    unique_name = f"Test Aisle {uuid4().hex[:8]}"

    # Create
    created = client.post("/categories", json={"name": unique_name})
    assert created.status_code == 201
    category_id = created.json()["category_id"]

    # Duplicate active name -> 409 Conflict
    duplicate = client.post("/categories", json={"name": unique_name})
    assert duplicate.status_code == 409

    # Update
    renamed = f"{unique_name} Updated"
    updated = client.patch(f"/categories/{category_id}", json={"name": renamed})
    assert updated.status_code == 200
    assert updated.json()["name"] == renamed

    # Soft delete -> 204 No Content, then 404 on GET
    deleted = client.delete(f"/categories/{category_id}")
    assert deleted.status_code == 204
    missing = client.get(f"/categories/{category_id}")
    assert missing.status_code == 404

    # Re-creating a soft-deleted name restores the same row
    restored = client.post("/categories", json={"name": renamed})
    assert restored.status_code == 201
    assert restored.json()["category_id"] == category_id

    # Clean up by soft-deleting the temporary test category
    cleanup = client.delete(f"/categories/{category_id}")
    assert cleanup.status_code == 204
