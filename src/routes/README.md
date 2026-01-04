Clear cache for a specific email:
bash
curl -X DELETE http://localhost:3000/api/cache/clear \
-H "Content-Type: application/json" \
-d '{"email": "test@example.com"}'


Clear cache by pattern:
bash
curl -X DELETE http://localhost:3000/api/cache/clear \
-H "Content-Type: application/json" \
-d '{"pattern": "email:validation:*@gmail.com"}'


Clear all email validation cache:
bash
curl -X DELETE http://localhost:3000/api/cache/clear \
-H "Content-Type: application/json" \
-d '{}'