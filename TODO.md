# SETTINGS VISIBILITY + GALLERY UPLOAD — TODO

## Task 1 — Settings visibility
1. [x] `backend/src/routes/settingsRoutes.js` — add `authorize('super_admin')` to `PUT /organization`.
2. [x] `frontend/components/Sidebar.tsx` — Settings visible for all 4 roles.
3. [x] `frontend/app/(dashboard)/settings/page.tsx` — show NGO/System cards only for super_admin; Account/Security for all.

## Task 2 — Gallery image upload
4. [x] `frontend/app/(dashboard)/dashboard/gallery/page.tsx` — add device upload + preview + validation, reuse POST /api/upload (Cloudinary).

## Verification
5. [x] `npx tsc --noEmit` (passed, exit 0)
6. [x] Manual role checks: Settings nav visible for all 4 roles; NGO/System cards gated to super_admin; backend PUT /settings/organization restricted to super_admin (403 for others).
7. [x] Gallery: URL path preserved; device upload via POST /api/upload (Cloudinary) with preview, replace/remove, type & size validation; works in Capacitor via native file picker.
8. [x] `git --no-pager diff --stat` + `git status --short`
