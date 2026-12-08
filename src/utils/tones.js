/**
 * Pappa.ai color system (from the Figma "Colors" page: Primary, Grey, Green / Success,
 * Red / Danger, Yellow / Warning, Blue / Info).
 *
 * Use these sparingly: the basic colors are for TAGS (small gradient pills) only. Everything else
 * (buttons, headings, icons, backgrounds) stays on the Primary indigo and Grey scales.
 *
 * Figma values used:
 *   Primary  50 #F2F1FF  100 #E4E2FF  200 #C8C5FF  300 #ACA8F8  500 #5048E5  600 #4840CF  700 #3C36AD
 *   Grey     50 #F9FAFB  100 #F3F4F6  200 #E5E7EA  500 #6D717F  700 #394050
 *   Green    50 #ECF8EF  100 #C5E9CD  200 #A9DEB4  500 #43B75D  800 #256533
 *   Red      50 #FDECEC  100 #FAC5C3  200 #F7A9A7  500 #EE443F  800 #832523
 *   Yellow   50 #FFF7E6  100 #FFE5B0  200 #FFD88A  500 #FFAA00  800 #8C5E00
 *   Blue     50 #E6F4FF  100 #B0DEFF  200 #8ACEFF  500 #0095FF  800 #00528C
 *
 * Keys (class strings are written out in full so Tailwind can see them):
 *   chip  - TAG: opaque soft gradient (50 -> halfway to 100) + 800 text + 200 outline
 *   icon  - flat soft square for icons (not a tag)
 *   solid - strong fill + white text (selected states)
 *   text  - text color only
 *   dot   - small dot fill
 *   border- thin outline color
 */
export const TONES = {
  primary: {
    chip: 'bg-gradient-to-r from-[#F2F1FF] to-[#EBE9FF] text-[#3C36AD] ring-1 ring-inset ring-[#C8C5FF] dark:bg-none dark:bg-[#1B1B45] dark:text-[#ACA8F8] dark:ring-[#3C36AD]',
    icon: 'bg-[#F2F1FF] text-[#5048E5] dark:bg-indigo-500/15 dark:text-[#ACA8F8]',
    solid: 'bg-[#5048E5] text-white dark:bg-[#5048E5]',
    text: 'text-[#5048E5] dark:text-[#ACA8F8]',
    dot: 'bg-[#5048E5] dark:bg-[#8B84F0]',
    border: 'border-[#5048E5]/35 dark:border-[#8B84F0]/50',
  },
  blue: {
    chip: 'bg-gradient-to-r from-[#E6F4FF] to-[#CBE9FF] text-[#00528C] ring-1 ring-inset ring-[#8ACEFF] dark:bg-none dark:bg-[#0B2A44] dark:text-[#8ACEFF] dark:ring-[#00528C]',
    icon: 'bg-[#E6F4FF] text-[#0088E8] dark:bg-blue-500/15 dark:text-[#8ACEFF]',
    solid: 'bg-[#0088E8] text-white',
    text: 'text-[#00528C] dark:text-[#8ACEFF]',
    dot: 'bg-[#0095FF]',
    border: 'border-[#0095FF]/35',
  },
  green: {
    chip: 'bg-gradient-to-r from-[#ECF8EF] to-[#D8F0DE] text-[#256533] ring-1 ring-inset ring-[#A9DEB4] dark:bg-none dark:bg-[#12301B] dark:text-[#A9DEB4] dark:ring-[#256533]',
    icon: 'bg-[#ECF8EF] text-[#3DA755] dark:bg-green-500/15 dark:text-[#A9DEB4]',
    solid: 'bg-[#3DA755] text-white',
    text: 'text-[#256533] dark:text-[#A9DEB4]',
    dot: 'bg-[#43B75D]',
    border: 'border-[#43B75D]/35',
  },
  yellow: {
    chip: 'bg-gradient-to-r from-[#FFF7E6] to-[#FFEEC8] text-[#8C5E00] ring-1 ring-inset ring-[#FFD88A] dark:bg-none dark:bg-[#3A2A05] dark:text-[#FFD88A] dark:ring-[#8C5E00]',
    icon: 'bg-[#FFF7E6] text-[#E89B00] dark:bg-yellow-500/15 dark:text-[#FFD88A]',
    solid: 'bg-[#E89B00] text-white',
    text: 'text-[#8C5E00] dark:text-[#FFD88A]',
    dot: 'bg-[#FFAA00]',
    border: 'border-[#FFAA00]/40',
  },
  red: {
    chip: 'bg-gradient-to-r from-[#FDECEC] to-[#FCD9D8] text-[#832523] ring-1 ring-inset ring-[#F7A9A7] dark:bg-none dark:bg-[#3A1514] dark:text-[#F7A9A7] dark:ring-[#832523]',
    icon: 'bg-[#FDECEC] text-[#D93E39] dark:bg-red-500/15 dark:text-[#F7A9A7]',
    solid: 'bg-[#D93E39] text-white',
    text: 'text-[#832523] dark:text-[#F7A9A7]',
    dot: 'bg-[#EE443F]',
    border: 'border-[#EE443F]/35',
  },
  /* Extra tag colors for the Home page section labels (so each section's label differs). */
  teal: {
    chip: 'bg-gradient-to-r from-[#E6F8F6] to-[#CCF0EC] text-[#0E6B63] ring-1 ring-inset ring-[#8FDDD4] dark:bg-none dark:bg-[#0B2F2C] dark:text-[#8FDDD4] dark:ring-[#0E6B63]',
    icon: 'bg-[#E6F8F6] text-[#14A398] dark:bg-teal-500/15 dark:text-[#8FDDD4]',
    solid: 'bg-[#14A398] text-white',
    text: 'text-[#0E6B63] dark:text-[#8FDDD4]',
    dot: 'bg-[#14B8A6]',
    border: 'border-[#14B8A6]/40',
  },
  orange: {
    chip: 'bg-gradient-to-r from-[#FFF1E8] to-[#FFE0CC] text-[#9A3D0C] ring-1 ring-inset ring-[#FDBA8C] dark:bg-none dark:bg-[#3A1D0B] dark:text-[#FDBA8C] dark:ring-[#9A3D0C]',
    icon: 'bg-[#FFF1E8] text-[#EA6A1F] dark:bg-orange-500/15 dark:text-[#FDBA8C]',
    solid: 'bg-[#EA6A1F] text-white',
    text: 'text-[#9A3D0C] dark:text-[#FDBA8C]',
    dot: 'bg-[#F97316]',
    border: 'border-[#F97316]/40',
  },
  pink: {
    chip: 'bg-gradient-to-r from-[#FDEDF6] to-[#FBD9EC] text-[#9D1C61] ring-1 ring-inset ring-[#F5A8D2] dark:bg-none dark:bg-[#3A0F26] dark:text-[#F5A8D2] dark:ring-[#9D1C61]',
    icon: 'bg-[#FDEDF6] text-[#DB2777] dark:bg-pink-500/15 dark:text-[#F5A8D2]',
    solid: 'bg-[#DB2777] text-white',
    text: 'text-[#9D1C61] dark:text-[#F5A8D2]',
    dot: 'bg-[#EC4899]',
    border: 'border-[#EC4899]/40',
  },
  grey: {
    chip: 'bg-gradient-to-r from-[#F9FAFB] to-[#EFF0F2] text-[#394050] ring-1 ring-inset ring-[#D2D5DB] dark:bg-none dark:bg-[#1E2530] dark:text-[#D2D5DB] dark:ring-[#394050]',
    icon: 'bg-[#F3F4F6] text-[#4D5461] dark:bg-slate-700/60 dark:text-slate-200',
    solid: 'bg-[#394050] text-white',
    text: 'text-[#394050] dark:text-[#D2D5DB]',
    dot: 'bg-[#6D717F]',
    border: 'border-[#9EA2AE]/40',
  },
};
