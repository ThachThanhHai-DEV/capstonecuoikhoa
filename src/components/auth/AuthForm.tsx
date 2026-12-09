"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";
import { saveAuthSession } from "@/lib/auth";
import type { ThongTinNguoiDung } from "@/types/fiverr";

type AuthFormProps = {
    mode: "login" | "register";
};

type SignInContent = {
    token?: string;
    user?: ThongTinNguoiDung;
};

export function AuthForm({ mode }: AuthFormProps) {
    const router = useRouter();
    const isRegister = mode === "register";

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [birthday, setBirthday] = useState("2000-01-01");
    const [gender, setGender] = useState<"true" | "false">("true");
    const [role, setRole] = useState("USER");

    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErrorMsg("");
        setSuccessMsg("");

        if (!email.trim() || !password.trim() || (isRegister && !name.trim())) {
            setErrorMsg("Vui lòng nhập đầy đủ các trường bắt buộc.");
            return;
        }

        setIsSubmitting(true);

        try {
            if (isRegister) {
                await apiRequest<ThongTinNguoiDung>("/auth/signup", {
                    method: "POST",
                    body: {
                        id: 0,
                        name: name.trim(),
                        email: email.trim(),
                        password,
                        phone: phone.trim(),
                        birthday: birthday.trim(),
                        gender: gender === "true",
                        role: "USER", // Luôn mặc định là USER khi đăng ký công khai
                        skill: [],
                        certification: [],
                    },
                });
                setSuccessMsg("Đăng ký tài khoản thành công! Đang chuyển tới trang đăng nhập...");
                setTimeout(() => {
                    router.push("/login");
                }, 1000);
            } else {
                const res = await apiRequest<SignInContent>("/auth/signin", {
                    method: "POST",
                    body: {
                        email: email.trim(),
                        password,
                    },
                });

                const token = res.content?.token || "";
                const user = res.content?.user;

                if (token && user) {
                    saveAuthSession({ token, user });
                }

                router.push("/");
                router.refresh();
            }
        } catch (err) {
            setErrorMsg(
                err instanceof Error
                    ? err.message
                    : isRegister
                        ? "Đăng ký thất bại."
                        : "Email hoặc mật khẩu không chính xác."
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900">
                    {isRegister ? "Tạo tài khoản mới" : "Đăng nhập"}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    {isRegister
                        ? "Điền thông tin để đăng ký tài khoản trên hệ thống Fiverr."
                        : "Đăng nhập để thuê dịch vụ, đánh giá và quản lý hồ sơ."}
                </p>
            </div>

            {errorMsg && (
                <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {errorMsg}
                </div>
            )}

            {successMsg && (
                <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    {successMsg}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {isRegister && (
                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Họ và tên *
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Nguyễn Văn A"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-600"
                        />
                    </div>
                )}

                <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                        Email *
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-600"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                        Mật khẩu *
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-600"
                    />
                </div>

                {isRegister && (
                    <>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Số điện thoại
                                </label>
                                <input
                                    type="text"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="0901234567"
                                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-600"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Giới tính
                                </label>
                                <select
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value as "true" | "false")}
                                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-emerald-600"
                                >
                                    <option value="true">Nam</option>
                                    <option value="false">Nữ</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Ngày sinh
                                </label>
                                <input
                                    type="text"
                                    value={birthday}
                                    onChange={(e) => setBirthday(e.target.value)}
                                    placeholder="2000-01-01"
                                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-600"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Vai trò
                                </label>
                                <input
                                    type="text"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    placeholder="USER"
                                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-600"
                                />
                            </div>
                        </div>
                    </>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60 cursor-pointer"
                >
                    {isSubmitting
                        ? isRegister
                            ? "Đang đăng ký..."
                            : "Đang đăng nhập..."
                        : isRegister
                            ? "Đăng ký"
                            : "Đăng nhập"}
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
                {isRegister ? (
                    <>
                        Đã có tài khoản?{" "}
                        <Link
                            href="/login"
                            className="font-semibold text-emerald-700 hover:underline"
                        >
                            Đăng nhập ngay
                        </Link>
                    </>
                ) : (
                    <>
                        Chưa có tài khoản?{" "}
                        <Link
                            href="/register"
                            className="font-semibold text-emerald-700 hover:underline"
                        >
                            Đăng ký ngay
                        </Link>
                    </>
                )}
            </p>
        </div>
    );
}