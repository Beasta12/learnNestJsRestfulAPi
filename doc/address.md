# Address API Spec

## Create Address

Endpoint: POST /api/contacts/:contactId/addresses

Headers:

- Authorization: token

Request Body:

```json
{
  "street": "Jalan Contoh",
  "city": "Kota",
  "province": "Provinsi",
  "country": "Negara",
  "postal_code": "1234"
}
```

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "street": "Jalan Contoh",
    "city": "Kota",
    "province": "Provinsi",
    "country": "Negara",
    "postal_code": "1234"
  }
}
```

Response Body (Failed):

```json
{
    "errors": "Unauthorized
}
```

## Get Address

Endpoint: GET /api/contacts/:contactId/addresses/:addressId

Headers:

- Authorization: token

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "street": "Jalan Contoh",
    "city": "Kota",
    "province": "Provinsi",
    "country": "Negara",
    "postal_code": "1234"
  }
}
```

Response Body (Failed):

```json
{
    "errors": "Unauthorized
}
```

## Update Address

Endpoint: PUT /api/contacts/:contactId/addresses/:addressId

Headers:

- Authorization: token

Request Body:

```json
{
  "id": 1,
  "street": "Jalan Contoh",
  "city": "Kota",
  "province": "Provinsi",
  "country": "Negara",
  "postal_code": "1234"
}
```

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "street": "Jalan Contoh",
    "city": "Kota",
    "province": "Provinsi",
    "country": "Negara",
    "postal_code": "1234"
  }
}
```

Response Body (Failed):

```json
{
    "errors": "Unauthorized
}
```

## Remove Address

Endpoint: DELETE /api/contacts/:contactId/addresses/:addressId

Headers:

- Authorization: token

Response Body (Success):

```json
{
  "data": true
}
```

Response Body (Failed):

```json
{
  "errors": "Unauthorized"
}
```

## List Addresses

Endpoint: GET /api/contacts/:contactId/addresses

Headers:

- Authorization: token

Response Body (Success):

```json
{
  "data": [
    {
      "id": 1,
      "street": "Jalan Contoh",
      "city": "Kota",
      "province": "Provinsi",
      "country": "Negara",
      "postal_code": "1234"
    },
    {
      "id": 2,
      "street": "Jalan Contoh 2",
      "city": "Kota 2",
      "province": "Provinsi 2",
      "country": "Negara 2",
      "postal_code": "1239"
    }
  ]
}
```

Response Body (Failed):

```json
{
    "errors": "Unauthorized
}
```
