import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function EventsManagementPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
          Sự kiện
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
          Quản lý sự kiện
        </h1>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <Badge variant="outline" className="mb-3">
            Phân hệ Quản lý sự kiện
          </Badge>
          <p className="text-sm font-semibold text-foreground">
            Danh sách sự kiện đang mở bán và các bản nháp
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Khu vực tạo mới, cấu hình hạng vé và theo dõi tiến độ bán vé.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
