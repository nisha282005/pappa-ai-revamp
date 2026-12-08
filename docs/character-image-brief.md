# Pappa.ai 3D character images: generation brief

The homepage needs 17 new images. They must all show the same cast, so generate them with one tool in
one session and reuse the same reference image or seed. Save them with the exact file names below, then
send them back and they will be cut out and wired into the site.

## Shared style (paste at the start of every prompt)

> Premium semi-realistic 3D character render, natural human proportions, realistic facial structure,
> natural eye size, friendly professional expression, soft studio lighting, realistic fabric and skin
> materials, clean polished finish, modern international school-management SaaS brand. Colour accents:
> indigo #4F46E5, deep navy #171936, white. Not cartoonish, not toy-like, no oversized eyes, no
> exaggerated expressions, no text or logos.

## The cast (keep identical in every image)

| Key | Person | Look |
|---|---|---|
| teacher | Female teacher, about 35 | Shoulder-length brown hair, light-blue blouse, navy cardigan, indigo lanyard, holds a folder |
| dad | Father, about 40 | Short dark-blond hair, light-blue shirt with rolled sleeves, grey trousers |
| boy | Boy student, about 10 | Short brown hair, white shirt, navy tie, navy shorts, navy backpack |
| girl | Girl student, about 9 | Light-brown ponytail, white shirt, navy tie, navy pleated skirt, navy backpack |
| admin | Male administrator, about 45 | Neat dark hair with slight grey, glasses, navy suit, white shirt, indigo tie, holds a tablet |
| mom | Mother, about 38 | Long auburn hair, soft-pink blouse, beige trousers, tan shoulder bag |
| staff | Staff/volunteer, about 28 | Dark curly hair, navy polo shirt with a "STAFF" lanyard card |

The cast should be predominantly White, with natural diversity. The brief leaves the exact mix to you.

## 1. Hero (2 images, 1672 x 941, landscape, same camera)

Everything else in the hero (gate swing, walk, blur, text) is animated in code from these two.

- `hero-closed.png`: Front view of an elegant school entrance with stone pillars, wall lanterns and
  a tall dark-iron double gate, **closed**. A modern white-and-glass school building with a "School"
  sign is visible through the bars. Late-afternoon warm light, nobody in the scene. Leave empty sky at
  the top (the headline sits there).
- `hero-open.png`: **Exactly the same picture and camera**, made by editing `hero-closed.png` rather
  than generating a new image. The gate is fully open, swung inward, and the whole cast except staff
  stands in one row on the path just inside the gate, left to right: teacher, dad, boy, girl, admin, mom.
  They are full-body with their feet visible, facing the camera, not overlapping, and small in the
  frame (about 35–45% of the image height).

## 2. School Community cards (4 images, landscape photo-style crops)

Each image shows the character at work, waist-up, in a softly blurred school setting:

- `community-administrator.png` (about 1066 x 772): the admin at a desk with a laptop, in an office.
- `community-teacher.png` (about 1280 x 1322): the teacher in a classroom holding a tablet.
- `community-parent.png` (about 1056 x 666): mom looking at a phone at the school gate.
- `community-staff.png` (about 1086 x 622): staff with a laptop in a school hallway.

## 3. One Account portraits (5 images, 512 x 512)

Head-and-shoulders, centred, on a **plain flat #F1F0FF background**, all at the same framing:
`account-teacher.png`, `account-administrator.png`, `account-student.png` (the girl),
`account-parent.png` (dad), `account-staff.png`.

## 4. Testimonial avatars (3 images, 256 x 256)

Head-and-shoulders, same framing, on a plain #F1F0FF background:
`testimonial-teacher.png`, `testimonial-admin.png`, `testimonial-parent.png` (mom).

These can be crops of the One Account portraits if they look right small.
