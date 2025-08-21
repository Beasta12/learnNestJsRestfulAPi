# Contact API Spec

## Create Contact

Endpoint: POST /api/contacts

Headers:

- Authorization: token

Request Body:

```json
{
  "first_name": "Eko Kurniawan",
  "last_name": "Khaneddy",
  "email": "eko@example.com",
  "phone": "08123802141"
}
```

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "first_name": "Eko Kurniawan",
    "last_name": "Khaneddy",
    "email": "eko@example.com",
    "phone": "08123802141"
  }
}
```

Response Body (Failed):

```json
{
  "errors": "Unauthorized"
}
```

## Get Contact

Endpoint: GET /api/contacts/:id

Headers:

- Authorization: token

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "first_name": "Eko Kurniawan",
    "last_name": "Khaneddy",
    "email": "eko@example.com",
    "phone": "08123802141"
  }
}
```

Response Body (Failed):

```json
{
  "errors": "Unauthorized"
}
```

## Update Contact

Endpoint: PUT /api/contacts/:id

Headers:

- Authorization: token

Request Body:

```json
{
  "id": 1,
  "first_name": "Eko Kurniawan",
  "last_name": "Khaneddy",
  "email": "eko@example.com",
  "phone": "08123802141"
}
```

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "first_name": "Eko Kurniawan",
    "last_name": "Khaneddy",
    "email": "eko@example.com",
    "phone": "08123802141"
  }
}
```

Response Body (Failed):

```json
{
  "errors": "Unauthorized"
}
```

## Remove Contact

Endpoint: DELETE /api/contacts/:id

Headers:

- Authorization: token

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "first_name": "Eko Kurniawan",
    "last_name": "Khaneddy",
    "email": "eko@example.com",
    "phone": "08123802141"
  }
}
```

Response Body (Failed):

```json
{
  "errors": "Unauthorized"
}
```

## Update Contact

Endpoint: DELETE /api/contacts/:id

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

## Search Contact

Endpoint: GET /api/contacts

Headers:

- Authorization: token

Query Params:

- name: string, contact first name or contact last name, optional
- phone: string, contact phone, optional
- email: string, contact email, optional
- page: int, default 1
- size: int, default 10

Response Body (Success):

```json
{
  "data": [
    {
      "id": 1,
      "first_name": "Eko Kurniawan",
      "last_name": "Khaneddy",
      "email": "eko@example.com",
      "phone": "08123802141"
    },
    {
      "id": 2,
      "first_name": "Eko Kurniawan 2",
      "last_name": "Khaneddy 2",
      "email": "eko2@example.com",
      "phone": "08123802143"
    }
  ],
  "paging": {
    "current_page": 1,
    "total_page": 10,
    "size_page": 10
  }
}
```

Response Body (Failed):

```json
{
  "errors": "Unauthorized"
}
```
