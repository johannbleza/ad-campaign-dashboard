"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "./ui/badge";
import { User } from "lucide-react";
import { Posts } from "@/types";

interface GridViewProps {
  data: Posts[];
}

const GridView = ({ data }: GridViewProps) => {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
      {data.map((item) => (
        <Card key={item.id.toString()}>
          <CardHeader>
            <div className="flex justify-between text-xs mb-2">
              <Badge>ID: {item.id}</Badge>
              <div className="flex gap-1 items-center text-muted-foreground">
                <User className="size-4" />
                User {item.userId}
              </div>
            </div>
            <CardTitle className="truncate">{item.title}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p>{item.body}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default GridView;
