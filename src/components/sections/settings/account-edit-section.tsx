"use client";

import { useState } from "react";
import { RefreshCw, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useAuthUser, type AuthUser } from "@/hooks/use-auth-user";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

function AccountEditForm({ user }: { user: AuthUser }) {
  // Khởi tạo state trực tiếp từ user mà không cần useEffect (Chuẩn React 19)
  const [name, setName] = useState(user.name || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [address, setAddress] = useState(user.address || "");
  const [avatarUrl, setAvatarUrl] = useState(
    user.avatar ||
      `https://api.dicebear.com/10.x/miniavs/svg?seed=${encodeURIComponent(user.email)}&backgroundColor=ffe3ea,e3edff,e2f5e9,fdf1d4,efe6ff`,
  );
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Sinh avatar ngẫu nhiên DiceBear
  const handleRandomizeAvatar = () => {
    const randomSeed = Math.random().toString(36).substring(2, 10);
    const newAvatar = `https://api.dicebear.com/10.x/miniavs/svg?seed=${randomSeed}&backgroundColor=ffe3ea,e3edff,e2f5e9,fdf1d4,efe6ff`;
    setAvatarUrl(newAvatar);
  };

  // Lưu thông tin hồ sơ
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg("Họ và tên không được để trống.");
      return;
    }

    setIsSaving(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 400));

      const updatedUser: AuthUser = {
        ...user,
        name: name.trim(),
        phone: phone.trim() || undefined,
        address: address.trim() || undefined,
        avatar: avatarUrl,
      };

      localStorage.setItem("ticketluxe_user", JSON.stringify(updatedUser));
      window.dispatchEvent(new Event("auth-change"));

      setSuccessMsg("Cập nhật thông tin tài khoản thành công!");
    } catch {
      setErrorMsg("Đã có lỗi xảy ra khi lưu. Vui lòng thử lại.");
    } finally {
      setIsSaving(false);
    }
  };

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "TL";

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardContent className="space-y-6">
          {/* Banner Thông báo */}
          {successMsg && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}
          {errorMsg && (
            <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
              <AlertCircle className="size-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Khu vực Avatar Preview & Đổi ngẫu nhiên */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">
              Ảnh đại diện
            </Label>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Avatar className="size-20 shrink-0 border border-border">
                <AvatarImage src={avatarUrl} alt={name} />
                <AvatarFallback className="text-lg font-bold bg-secondary text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="flex flex-col gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleRandomizeAvatar}
                  className="w-fit gap-1.5 text-xs"
                >
                  <RefreshCw className="size-3.5" />
                  <span>Đổi khuôn mặt ngẫu nhiên</span>
                </Button>
                <p className="text-[11px] text-muted-foreground">
                  Ảnh avatar hoạt hình sinh tự động hoặc dán liên kết ảnh mới.
                </p>
              </div>
            </div>
          </div>

          {/* Lưới các trường thông tin */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="user-name" className="text-xs font-medium">
                Họ và tên
              </Label>
              <Input
                id="user-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nhập họ và tên..."
                className="h-9"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="user-email" className="text-xs font-medium">
                Địa chỉ Email
              </Label>
              <Input
                id="user-email"
                value={user.email}
                disabled
                className="h-9 cursor-not-allowed bg-muted/30 opacity-70"
              />
              <p className="text-[11px] text-muted-foreground">
                Email dùng để đăng nhập và không thể sửa đổi.
              </p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="user-phone" className="text-xs font-medium">
                Số điện thoại
              </Label>
              <Input
                id="user-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09xx xxx xxx"
                className="h-9"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="user-address" className="text-xs font-medium">
                Địa chỉ / Khu vực
              </Label>
              <Input
                id="user-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Ví dụ: Quận 1, TP. Hồ Chí Minh"
                className="h-9"
              />
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-start border-t border-border/50 bg-muted/10 p-4">
          <Button type="submit" disabled={isSaving} size="sm" className="gap-2">
            {isSaving && <Loader2 className="size-3.5 animate-spin" />}
            <span>Lưu thay đổi</span>
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}

export function AccountEditSection() {
  const { user } = useAuthUser();

  if (!user) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Chỉnh sửa tài khoản
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Cập nhật ảnh đại diện, thông tin định danh và địa chỉ liên hệ của bạn.
        </p>
      </div>

      <AccountEditForm key={user.id} user={user} />
    </div>
  );
}
