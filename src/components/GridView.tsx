import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "./ui/badge";
import { User } from "lucide-react";
import { Posts } from "@/types";

interface GridViewProps {
  data: Posts[];
}

const GridView = ({ data = [] }: GridViewProps) => {
  return (
    <div className="grid grid-cols-3 gap-3">
      {data.map((item, index) => (
        <Card id={index.toString()}>
          <CardHeader>
            <div className="flex justify-between text-xs mb-4">
              <Badge>ID:58</Badge>
              <div className="flex gap-1 items-center text-muted-foreground">
                <User className="size-4" />
                User 1
              </div>
            </div>
            <CardTitle>Card Title</CardTitle>
          </CardHeader>
          <CardContent className="text-foreground">
            <p>some description</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default GridView;
