export type ApiResponse<T> = {
  statusCode: number;
  content: T;
  dateTime?: string;
  message?: string;
};


export type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  userToken?: string;
  revalidate?: number;
  cache?: RequestCache;
};

export type ThongTinNguoiDung = {
    id: number;
    name: string;
    email: string;
    password?: string;
    phone?: string;
    birthday?: string;
    gender?: boolean;
    role?: string;
    skill?: string[];
    certification?: string[];
    bookingJob: string[];
};


export type DangNhapView = {
    email: string;
    password: string;
};


export type BinhLuanViewModel = {
    id: number;
    maCongViec: number;
    maNguoiBinhLuan: number;
    ngayBinhLuan: string;
    noiDung: string;
    saoBinhLuan: number;
};


export type ChiTietLoaiView = {
    id: number;
    tenChiTiet: string;
};

export type ChiTietLoaiCongViecViewModel = {
    id: number;
    tenChiTiet: string;
    maLoaiCongViec: number;
    danhSachChiTiet: number[];
};


export type CongViecViewModel = {
    id: number;
    tenCongViec: string;
    danhGia: number;
    giaTien: number;
    nguoiTao: number;
    hinhAnh: string;
    moTa: string;
    maChiTietLoaiCongViec: number;
    moTaNgan: string;
    saoCongViec: number;
};

export type LoaiCongViecViewModel = {
    id: number;
    tenLoaiCongViec: string;
};


export type ThueCongViecViewModel = {
    id: number;
    maCongViec: number;
    maNguoiThue: number;
    ngayThue: string;
    hoanThanh: boolean;
};


export type BinhLuanMoRong = BinhLuanViewModel & {
    tenNguoiBinhLuan?: string;
    avatar?: string;
};

export type ThueCongViecMoRong = ThueCongViecViewModel & {
    congViec?: CongViecViewModel;
};

