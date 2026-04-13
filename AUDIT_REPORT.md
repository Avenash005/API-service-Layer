# Audit Report for DevMarket API Calls

## Summary

Audited src/pages/\*.jsx files:

**Total fetch() calls**: 8+

- ProductsPage.jsx: 3 (products, categories, post carts)
- CartPage.jsx: 4 (carts/user/1, products/:id per item, delete carts/:id)
- Likely more in ProductDetailPage, ProfilePage (not read yet).

**Hardcoded URLs**: All use 'https://fakestoreapi.com' directly (5+ instances).
**Token retrievals**: manual localStorage.getItem('auth_token') in handleAddToCart, handleRemove.
**Error handling**: Inconsistent – some .catch console.error, some alert, some no check res.ok.

## Problems

- No single source of truth for BASE_URL – backend change requires multi-file edit.
- Manual token attach – easy to forget.
- No global error/interceptor for 401.
- Nested promises in CartPage.
- No caching/retry.

This breaks maintainability at scale.

Next: Create api.js service layer.
