import AdminCareerForm from "@/components/careers/AdminCareerForm";

export default async function EditCareerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <AdminCareerForm careerId={id} />;
}