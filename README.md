# MyMudik - THR Minggu 4 State Management

## Informasi Mahasiswa

- Nama : Rafa Umar Abdus Syakur
- NIM : 2410501045
- Opsi : C - MyMudik

## Deskripsi Aplikasi

MyMudik adalah aplikasi mobile yang dibangun menggunakan React Native untuk membantu persiapan mudik. Aplikasi ini membantu pengguna mengelola:

- Checklist barang untuk mencatat item,
- Destinasi yang ingin dituju, dan
- Anggaran pengeluaran untuk menghitung pengeluaran selama mudik.

## Hooks yang Digunakan

- useState: Digunakan di ThemeContext (menentukan tema yang digunakan user) dan Screens (mengelola state lokal seperti form input).
- useEffect: Digunakan di beberapa Context (seperti Checklist, Destination, Expenses, Theme) untuk load dan save data ke AsyncStorage.
- useReducer: Digunakan di beberapa provider untuk mengelola state kompleks. Action types yang dipakai:
  - `ChecklistContext`: `SET_ITEMS`, `ADD_ITEM`, `TOGGLE_ITEM`, `REMOVE_ITEM`
  - `DestinationContext`: `SET_ITEMS`, `ADD_ITEM`, `TOGGLE_ITEM`, `REMOVE_ITEM`
  - `ExpensesContext`: `SET_ITEMS`, `ADD_ITEM`, `REMOVE_ITEM`
- Custom Hook:
  - `useChecklistActions()` : mengambil daftar barang yang ingin dibawa, menyediakan `addItem`, `toggleItem`, `removeItem`, serta menghitung `checkedItems`, `totalItems` dan `progress`.
  - `useDestinationActions()` : mengambil data kunjungan, menyediakan `addItem`, `toggleItem`, `removeVisit`, serta menghitung `totalItems`, `checkedItems` dan `progress`.
  - `useExpenseActions()` : mengambil data pengeluaran (Bensin, Tol, Oleh-oleh, Lainnya) dan menyediakan fungsi `addItem`, `removeItem`, `totalAmount`, `totalAmount`, `categorySummary`, serta `categoryPercentage`.

## Screenshot

### Dashboard - Light Theme
<p align="center">
   <img width="300" alt="dashboard-light" src="https://github.com/user-attachments/assets/7cf815f5-2931-4206-a7c2-2f63405ec648" />
</p>

### Checklist - Light Theme
<p align="center">
   <img width="300" alt="checklist-light" src="https://github.com/user-attachments/assets/a8340944-9d72-4b7e-ab89-a6460c6dd485" />
</p>

### Destinasi - Light Theme
<p align="center">
   <img width="300" alt="destinasi-light" src="https://github.com/user-attachments/assets/faf52c0e-6b08-4fbb-9ac1-3e48b96ca4f7" />
</p>

### Pengeluaran - Light Theme
<p align="center">
   <img width="300" alt="pengeluaran-light" src="https://github.com/user-attachments/assets/0ff35ae8-a571-4459-8ab9-81114815f1eb" />
</p>

### Dashboard - Dark Theme
<p align="center">
   <img width="300" alt="dashboard-dark" src="https://github.com/user-attachments/assets/6e56ab94-46e4-4567-9083-b152e0696753" />
</p>

### Checklist - Dark Theme
<p align="center">
   <img width="300" alt="checklist-dark" src="https://github.com/user-attachments/assets/fef5c99f-6aa8-4c60-8e13-cb9f88981d17" />
</p>

### Destinasi - Dark Theme
<p align="center">
   <img width="300" alt="destinasi-dark" src="https://github.com/user-attachments/assets/6ef1a2c7-3f01-4a9f-b47b-4db830d0ddc4" />
</p>

### Pengeluaran - Dark Theme
<p align="center">
   <img width="300" alt="pengeluaran-dark" src="https://github.com/user-attachments/assets/270cddbb-7abe-4fea-b2ca-f0f16297996c" />
</p>

## Cara Menjalankan

```bash
npm install && npx expo start
```
