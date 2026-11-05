"use client";

import { useState } from "react";
import {
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Laptop,
  Smartphone,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { mockLoginSessions, type LoginSession } from "@/data/user-profile";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function SecuritySection() {
  // State đổi mật khẩu
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // State lịch sử đăng nhập
  const [sessions, setSessions] = useState<LoginSession[]>(mockLoginSessions);
  const [revokedMsg, setRevokedMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    if (!currentPassword) {
      setErrorMsg("Vui lòng nhập mật khẩu hiện tại.");
      return;
    }

    if (newPassword.length < 6) {
      setErrorMsg("Mật khẩu mới phải có tối thiểu 6 ký tự.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg("Mật khẩu xác nhận không khớp. Vui lòng kiểm tra lại.");
      return;
    }

    if (newPassword === currentPassword) {
      setErrorMsg("Mật khẩu mới không được trùng với mật khẩu hiện tại.");
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setSuccessMsg(
        "Đổi mật khẩu thành công! Tài khoản của bạn đã được cập nhật.",
      );
    } catch {
      setErrorMsg("Đã xảy ra lỗi khi cập nhật mật khẩu. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Đăng xuất 1 thiết bị
  const handleRevokeSession = (sessionId: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    setRevokedMsg("Đã thu hồi phiên đăng nhập thành công.");
    setTimeout(() => setRevokedMsg(null), 3000);
  };

  // Đăng xuất toàn bộ các thiết bị khác
  const handleRevokeAllOtherSessions = () => {
    setSessions((prev) => prev.filter((s) => s.isCurrent));
    setRevokedMsg("Đã đăng xuất khỏi tất cả các thiết bị khác.");
    setTimeout(() => setRevokedMsg(null), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Tiêu đề trang */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Mật khẩu & Bảo mật
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Quản lý mật khẩu đăng nhập và theo dõi các thiết bị đang hoạt động.
        </p>
      </div>

      {/* 1. CARD: ĐỔI MẬT KHẨU */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="space-y-5">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Đổi mật khẩu
              </h2>
            </div>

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

            <div className="space-y-4 sm:max-w-md">
              {/* Mật khẩu hiện tại */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="current-password"
                  className="text-xs font-medium"
                >
                  Mật khẩu hiện tại
                </Label>
                <div className="relative">
                  <Input
                    id="current-password"
                    type={showCurrentPass ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Nhập mật khẩu hiện tại..."
                    className="h-9 pr-9"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowCurrentPass(!showCurrentPass)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 size-7 text-muted-foreground hover:text-foreground"
                    aria-label="Ẩn hiện mật khẩu"
                  >
                    {showCurrentPass ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Mật khẩu mới */}
              <div className="space-y-1.5">
                <Label htmlFor="new-password" className="text-xs font-medium">
                  Mật khẩu mới
                </Label>
                <div className="relative">
                  <Input
                    id="new-password"
                    type={showNewPass ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Tối thiểu 6 ký tự..."
                    className="h-9 pr-9"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowNewPass(!showNewPass)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 size-7 text-muted-foreground hover:text-foreground"
                    aria-label="Ẩn hiện mật khẩu"
                  >
                    {showNewPass ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Xác nhận mật khẩu mới */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="confirm-password"
                  className="text-xs font-medium"
                >
                  Xác nhận mật khẩu mới
                </Label>
                <div className="relative">
                  <Input
                    id="confirm-password"
                    type={showConfirmPass ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Nhập lại mật khẩu mới..."
                    className="h-9 pr-9"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowConfirmPass(!showConfirmPass)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 size-7 text-muted-foreground hover:text-foreground"
                    aria-label="Ẩn hiện mật khẩu"
                  >
                    {showConfirmPass ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex justify-start border-t border-border/50 bg-muted/10 p-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              size="sm"
              className="gap-2"
            >
              {isSubmitting && <Loader2 className="size-3.5 animate-spin" />}
              <span>Cập nhật mật khẩu</span>
            </Button>
          </CardFooter>
        </Card>
      </form>

      {/* 2. CARD: LỊCH SỬ ĐĂNG NHẬP & THIẾT BỊ HOẠT ĐỘNG */}
      <Card>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Lịch sử đăng nhập & Thiết bị
              </h2>
            </div>

            {sessions.some((s) => !s.isCurrent) && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleRevokeAllOtherSessions}
                className="text-xs gap-1.5 self-start sm:self-auto"
              >
                <LogOut className="size-3.5" />
                <span>Đăng xuất các thiết bị khác</span>
              </Button>
            )}
          </div>

          {revokedMsg && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-xs text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-3.5 shrink-0" />
              <span>{revokedMsg}</span>
            </div>
          )}

          {/* Danh sách các phiên đăng nhập */}
          <div className="divide-y divide-border/50 rounded-xl border border-border/60">
            {sessions.map((session) => {
              const isMobile =
                session.device.toLowerCase().includes("iphone") ||
                session.device.toLowerCase().includes("android");
              const Icon = isMobile ? Smartphone : Laptop;

              return (
                <div
                  key={session.id}
                  className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/30 text-muted-foreground">
                      <Icon className="size-4" />
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-foreground">
                          {session.device} • {session.browser}
                        </p>
                        {session.isCurrent && (
                          <Badge
                            variant="outline"
                            className="border-emerald-500/30 bg-emerald-500/10 text-[10px] text-emerald-600 dark:text-emerald-400 gap-1 px-1.5 py-0"
                          >
                            <ShieldCheck className="size-2.5" />
                            <span>Thiết bị này</span>
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {session.location} • IP: {session.ip} •{" "}
                        <span
                          className={
                            session.isCurrent
                              ? "text-emerald-600 dark:text-emerald-400 font-medium"
                              : ""
                          }
                        >
                          {session.lastActive}
                        </span>
                      </p>
                    </div>
                  </div>

                  {!session.isCurrent && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRevokeSession(session.id)}
                      className="text-xs text-muted-foreground hover:text-destructive self-end sm:self-auto"
                    >
                      Đăng xuất
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
