// src/data/lessons.js

export const lessons = [
{
id:1,
title:"مقدمة قواعد البيانات",
category:"Basics",
explanation:"قاعدة البيانات هي مجموعة منظمة من البيانات.",
content:`Database -> Tables -> Rows -> Columns`,
challenge:"اذكر مكونات قاعدة البيانات الأساسية."
},

{
id:2,
title:"CREATE TABLE",
category:"DDL",
explanation:"إنشاء جدول جديد.",
content:`
CREATE TABLE Students(
 Id INTEGER,
 Name TEXT,
 Grade INTEGER
);
`,
challenge:"أنشئ جدول Employees يحتوي Id و Name و Salary."
},

{
id:3,
title:"INSERT",
category:"CRUD",
explanation:"إضافة بيانات للجدول.",
content:`
INSERT INTO Students
VALUES(1,'Ahmed',90);
`,
challenge:"أضف الطالب Mona درجته 85."
},

{
id:4,
title:"SELECT *",
category:"CRUD",
explanation:"عرض جميع البيانات.",
content:`
SELECT * FROM Students;
`,
challenge:"اعرض جميع بيانات جدول Students."
},

{
id:5,
title:"SELECT Columns",
category:"CRUD",
explanation:"عرض أعمدة محددة.",
content:`
SELECT Name,Grade
FROM Students;
`,
challenge:"اعرض أسماء الطلاب فقط."
},

{
id:6,
title:"WHERE",
category:"Filtering",
explanation:"تصفية البيانات.",
content:`
SELECT *
FROM Students
WHERE Grade > 80;
`,
challenge:"اعرض الطلاب الذين درجتهم أكبر من 90."
},

{
id:7,
title:"AND",
category:"Filtering",
explanation:"ربط أكثر من شرط.",
content:`
SELECT *
FROM Students
WHERE Grade > 80
AND Name='Ahmed';
`,
challenge:"اعرض Mona إذا كانت درجتها أكبر من 80."
},

{
id:8,
title:"OR",
category:"Filtering",
explanation:"تحقق أحد الشرطين.",
content:`
SELECT *
FROM Students
WHERE Grade > 90
OR Name='Mona';
`,
challenge:"اعرض الطلاب الذين درجاتهم أكبر من 95 أو اسمهم Ahmed."
},

{
id:9,
title:"NOT",
category:"Filtering",
explanation:"عكس الشرط.",
content:`
SELECT *
FROM Students
WHERE NOT Grade < 80;
`,
challenge:"اعرض الطلاب الذين ليست درجاتهم أقل من 90."
},

{
id:10,
title:"BETWEEN",
category:"Filtering",
explanation:"العمل ضمن نطاق.",
content:`
SELECT *
FROM Students
WHERE Grade BETWEEN 80 AND 90;
`,
challenge:"اعرض الطلاب بين 70 و100."
},

{
id:11,
title:"IN",
category:"Filtering",
explanation:"البحث ضمن مجموعة قيم.",
content:`
SELECT *
FROM Students
WHERE Name IN('Ahmed','Ali');
`,
challenge:"اعرض Ahmed و Mona."
},

{
id:12,
title:"LIKE",
category:"Filtering",
explanation:"البحث النصي.",
content:`
SELECT *
FROM Students
WHERE Name LIKE 'A%';
`,
challenge:"اعرض الأسماء التي تبدأ بحرف M."
},

{
id:13,
title:"ORDER BY ASC",
category:"Sorting",
explanation:"ترتيب تصاعدي.",
content:`
SELECT *
FROM Students
ORDER BY Name ASC;
`,
challenge:"رتب الطلاب حسب الدرجة تصاعدياً."
},

{
id:14,
title:"ORDER BY DESC",
category:"Sorting",
explanation:"ترتيب تنازلي.",
content:`
SELECT *
FROM Students
ORDER BY Grade DESC;
`,
challenge:"رتب الأسماء تنازلياً."
},

{
id:15,
title:"COUNT",
category:"Functions",
explanation:"عد السجلات.",
content:`
SELECT COUNT(*)
FROM Students;
`,
challenge:"احسب عدد الطلاب."
},

{
id:16,
title:"MAX",
category:"Functions",
explanation:"أكبر قيمة.",
content:`
SELECT MAX(Grade)
FROM Students;
`,
challenge:"اعرض أعلى درجة."
},

{
id:17,
title:"MIN",
category:"Functions",
explanation:"أصغر قيمة.",
content:`
SELECT MIN(Grade)
FROM Students;
`,
challenge:"اعرض أقل درجة."
},

{
id:18,
title:"AVG",
category:"Functions",
explanation:"المتوسط الحسابي.",
content:`
SELECT AVG(Grade)
FROM Students;
`,
challenge:"احسب متوسط الدرجات."
},

{
id:19,
title:"SUM",
category:"Functions",
explanation:"مجموع القيم.",
content:`
SELECT SUM(Grade)
FROM Students;
`,
challenge:"احسب مجموع الدرجات."
},

{
id:20,
title:"GROUP BY",
category:"Grouping",
explanation:"تجميع البيانات.",
content:`
SELECT Department,
COUNT(*)
FROM Employees
GROUP BY Department;
`,
challenge:"احسب عدد الموظفين بكل قسم."
},

{
id:21,
title:"HAVING",
category:"Grouping",
explanation:"فلترة نتائج GROUP BY.",
content:`
SELECT Department,
COUNT(*)
FROM Employees
GROUP BY Department
HAVING COUNT(*) > 5;
`,
challenge:"اعرض الأقسام التي بها أكثر من 2 موظف."
},

{
id:22,
title:"INNER JOIN",
category:"Joins",
explanation:"إرجاع السجلات المتطابقة.",
content:`
SELECT *
FROM Employees E
INNER JOIN Departments D
ON E.DepartmentId=D.DepartmentId;
`,
challenge:"اربط Employees مع Departments."
},

{
id:23,
title:"LEFT JOIN",
category:"Joins",
explanation:"إرجاع كل سجلات الجدول الأيسر.",
content:`
SELECT *
FROM Employees E
LEFT JOIN Departments D
ON E.DepartmentId=D.DepartmentId;
`,
challenge:"نفذ LEFT JOIN."
},

{
id:24,
title:"RIGHT JOIN",
category:"Joins",
explanation:"إرجاع كل سجلات الجدول الأيمن.",
content:`
SELECT *
FROM Employees E
RIGHT JOIN Departments D
ON E.DepartmentId=D.DepartmentId;
`,
challenge:"نفذ RIGHT JOIN."
},

{
id:25,
title:"FULL JOIN",
category:"Joins",
explanation:"إرجاع جميع السجلات.",
content:`
SELECT *
FROM Employees E
FULL JOIN Departments D
ON E.DepartmentId=D.DepartmentId;
`,
challenge:"نفذ FULL JOIN."
},

{
id:26,
title:"Sub Query",
category:"Advanced",
explanation:"استعلام داخل استعلام.",
content:`
SELECT *
FROM Employees
WHERE Salary >
(
 SELECT AVG(Salary)
 FROM Employees
);
`,
challenge:"اعرض الموظفين الأكبر من متوسط الرواتب."
},

{
id:27,
title:"UPDATE",
category:"CRUD",
explanation:"تعديل البيانات.",
content:`
UPDATE Students
SET Grade=100
WHERE Id=1;
`,
challenge:"اجعل درجة Mona تساوي 90."
},

{
id:28,
title:"DELETE",
category:"CRUD",
explanation:"حذف سجل.",
content:`
DELETE FROM Students
WHERE Id=1;
`,
challenge:"احذف الطالب Ahmed."
},

{
id:29,
title:"ALTER TABLE",
category:"DDL",
explanation:"إضافة عمود.",
content:`
ALTER TABLE Students
ADD Email TEXT;
`,
challenge:"أضف عمود Phone."
},

{
id:30,
title:"DROP TABLE",
category:"DDL",
explanation:"حذف الجدول بالكامل.",
content:`
DROP TABLE Students;
`,
challenge:"احذف جدول Employees."
}
];