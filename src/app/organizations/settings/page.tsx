import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function OrganizationSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
          Cài đặt hệ thống
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
          Quản lý tài khoản tổ chức
        </h1>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <Badge variant="outline" className="mb-3">
            Quản lý tài khoản tổ chức
          </Badge>
          <p className="text-sm font-semibold text-foreground">
            Thiết lập thông tin tài khoản và bảo mật
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Quản lý thông tin cá nhân, email, số điện thoại và cài đặt bảo mật
            tài khoản.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
