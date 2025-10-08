"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "./ui/badge";
import { User } from "lucide-react";
import { Campaign } from "@/types";

interface ListViewProps {
  campaigns: Campaign[];
}

const ListView = ({ campaigns }: ListViewProps) => {
  return (
    <div className="">
      <Table>
        <TableCaption>End of List.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Body</TableHead>
            <TableHead className="text-right">User ID</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {campaigns.map((item) => (
            <TableRow key={item.id} className="w-20">
              <TableCell className="font-medium">{item.id}</TableCell>
              <TableCell className="truncate w-40">
                <p className="truncate w-80">{item.title}</p>
              </TableCell>
              <TableCell>
                <p className="truncate w-120">{item.body}</p>
              </TableCell>
              <TableCell className="text-right">{item.userId}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ListView;
