import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function ShortenForm() {
  return (
    <form className="mb-4">
      <div className="space-y-4">
        <Input className="h-12" />
        <Button className={`w-full p-2`} type="submit">
          Shorten URL
        </Button>
      </div>
    </form>
  );
}
