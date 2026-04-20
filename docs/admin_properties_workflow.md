# سير عمل إدارة العقارات المعلقة للمشرف

## نظرة عامة
هذا الدليل يوضح كيفية استخدام المشرف للـ APIs الجديدة لإدارة العقارات المعلقة (`is_available_by_admin = false`).

## الخطوات الأساسية

### 1. عرض العقارات المعلقة

```bash
GET /api/admin/properties/unavailable
Authorization: Bearer {admin_token}
```

**الاستجابة:**
```json
{
  "properties": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "title": "فيلا فاخرة",
        "description": "وصف العقار",
        "price": "500000.00",
        "type": "sale",
        "status": "pending",
        "location": "الرياض",
        "is_available_by_admin": false,
        "days_since_created": 5,
        "is_pending_review": true,
        "images": [...],
        "user": {
          "id": 2,
          "name": "أحمد محمد",
          "email": "ahmed@example.com"
        }
      }
    ]
  },
  "message": "تم استرجاع العقارات المعلقة بنجاح"
}
```

### 2. تصفية العقارات المعلقة

```bash
# تصفية حسب النوع
GET /api/admin/properties/unavailable?type=sale

# تصفية حسب الحالة
GET /api/admin/properties/unavailable?status=pending

# تصفية حسب السعر
GET /api/admin/properties/unavailable?min_price=100000&max_price=500000

# تصفية حسب الموقع
GET /api/admin/properties/unavailable?location=الرياض

# تصفية حسب المستخدم
GET /api/admin/properties/unavailable?user_id=2
```

### 3. مراجعة تفاصيل العقار

```bash
GET /api/properties/1
Authorization: Bearer {admin_token}
```

### 4. الموافقة على العقار (تفعيله)

```bash
GET /api/properties/availability/1
Authorization: Bearer {admin_token}
```

هذا سيغير `is_available_by_admin` من `false` إلى `true`

### 5. رفض العقار (حذفه)

```bash
DELETE /api/properties/1
Authorization: Bearer {admin_token}
```

### 6. تعديل العقار قبل الموافقة

```bash
POST /api/properties/1
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "title": "عنوان محدث",
  "price": 550000,
  "status": "active"
}
```

### 7. تحديث حالة العقار

```bash
POST /api/properties/status/1
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "status": "active"
}
```

## سيناريوهات الاستخدام

### السيناريو الأول: موافقة سريعة على عقار
1. عرض العقارات المعلقة
2. مراجعة تفاصيل العقار
3. تفعيل العقار مباشرة

### السيناريو الثاني: تعديل ثم موافقة
1. عرض العقارات المعلقة
2. تعديل معلومات العقار
3. تفعيل العقار

### السيناريو الثالث: رفض عقار
1. عرض العقارات المعلقة
2. مراجعة تفاصيل العقار
3. حذف العقار

### السيناريو الرابع: تصفية ومراجعة
1. تصفية العقارات حسب النوع أو السعر
2. مراجعة العقارات المفلترة
3. اتخاذ القرار المناسب لكل عقار

## معلومات إضافية في الاستجابة

كل عقار في قائمة العقارات المعلقة يحتوي على:

- `days_since_created`: عدد الأيام منذ إنشاء العقار
- `is_pending_review`: دائماً `true` للعقارات المعلقة
- `user`: معلومات المستخدم الذي أضاف العقار
- `images`: صور العقار
- `is_available_by_admin`: دائماً `false`

## نصائح للمشرف

1. **راجع الصور**: تأكد من جودة وملاءمة صور العقار
2. **تحقق من السعر**: تأكد من أن السعر معقول للموقع والنوع
3. **راجع الوصف**: تأكد من دقة واكتمال المعلومات
4. **تحقق من المستخدم**: راجع سجل المستخدم إذا كان متاحاً
5. **استخدم التصفية**: استخدم معاملات التصفية لتسهيل المراجعة

## معالجة الأخطاء

### خطأ 403 (غير مصرح)
```json
{
  "message": "غير مصرح لك بالوصول لهذه البيانات"
}
```
**الحل:** تأكد من أن المستخدم لديه دور `admin`

### خطأ 404 (غير موجود)
```json
{
  "message": "العقار غير موجود"
}
```
**الحل:** تأكد من صحة معرف العقار

### خطأ 422 (بيانات غير صحيحة)
```json
{
  "errors": {
    "status": ["الحالة المحددة غير صحيحة"]
  }
}
```
**الحل:** تأكد من صحة البيانات المرسلة 