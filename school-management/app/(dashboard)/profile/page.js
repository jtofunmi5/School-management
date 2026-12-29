import { UserProfile } from "@clerk/nextjs";

export default function ProfilePage() {
  return (
    <div className="flex-1 p-4 md:p-6 flex justify-center">
      <UserProfile routing="hash" />
    </div>
  );
}
