import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
          Báo cáo
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
          Báo cáo & Phân tích
        </h1>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <Badge variant="outline" className="mb-3">
            Phân hệ Báo cáo chuyên sâu
          </Badge>
          <p className="text-sm font-semibold text-foreground">
            Biểu đồ tốc độ bán vé, phân tích nhân khẩu học và tỷ lệ tham dự
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Hỗ trợ xuất báo cáo định dạng Excel / PDF.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
