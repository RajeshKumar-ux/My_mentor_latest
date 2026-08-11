import { redirect } from "next/navigation";
import { Award, Download } from "lucide-react";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { ShCard } from "@/components/skillhub/ui/sh-card";
import { ShButton } from "@/components/skillhub/ui/sh-button";

export default async function CertificatesPage() {
  const user = await requireUser("student");
  if (!user) redirect("/skillhub/login");

  const db = await getDb();
  const certificates = db.data.certificates.filter((c) => c.userId === user.id);

  return (
    <div>
      <h1 className="text-3xl font-bold text-sh-heading">Certificates</h1>
      <p className="mt-1 text-sh-muted">Earned automatically when you complete every level in a course.</p>

      {certificates.length === 0 ? (
        <ShCard className="mt-8 flex flex-col items-center gap-3 py-16 text-center">
          <Award className="h-10 w-10 text-sh-muted" />
          <p className="font-semibold text-sh-heading">No certificates yet</p>
          <p className="max-w-sm text-sm text-sh-muted">
            Complete every Beginner, Intermediate, and Expert level in a course to earn its certificate.
          </p>
        </ShCard>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {certificates.map((cert) => {
            const course = db.data.courses.find((c) => c.id === cert.courseId);
            return (
              <ShCard key={cert.id} strong className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sh-gold/15">
                    <Award className="h-6 w-6 text-sh-gold" />
                  </div>
                  <div>
                    <p className="font-bold text-sh-heading">{course?.name}</p>
                    <p className="text-xs text-sh-muted">
                      Issued {new Date(cert.issuedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <ShButton variant="secondary" size="sm">
                  <Download className="h-4 w-4" />
                </ShButton>
              </ShCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
