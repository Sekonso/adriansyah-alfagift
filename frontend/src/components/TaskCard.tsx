import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "./ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

function TaskCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Title</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odio ratione est obcaecati dicta
          harum laboriosam fuga beatae, rem, repellendus molestias eligendi, consectetur laborum?
          Iure magnam aut tempora, obcaecati exercitationem enim.
        </CardDescription>
      </CardContent>
      <CardFooter>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline">
                Todo
                <ChevronDown size={20} />
              </Button>
            }
          />
          <DropdownMenuContent>
            <DropdownMenuItem>Todo</DropdownMenuItem>
            <DropdownMenuItem>In Progress</DropdownMenuItem>
            <DropdownMenuItem>Done</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
}

export default TaskCard;
