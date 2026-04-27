import prisma from "@/lib/prisma";
import MembersClient from "@/app/admin/members/MembersClient";

export default async function MembersPage() {
  const members = await prisma.member.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  return <MembersClient initialMembers={JSON.parse(JSON.stringify(members))} />;
}
