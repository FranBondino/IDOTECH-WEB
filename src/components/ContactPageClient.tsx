"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SERVICE_OPTIONS, type ServiceKey } from "@/data/site-content";
import { ContactSection } from "./ContactSection";

const VALID_SERVICES = new Set<string>(SERVICE_OPTIONS.map((o) => o.value));

function ServiceQuerySync({
  onSync,
}: {
  onSync: (service: ServiceKey) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const param = searchParams.get("servicio") || "";
    if (VALID_SERVICES.has(param)) {
      onSync(param as ServiceKey);
    }
  }, [searchParams, onSync]);

  return null;
}

export function ContactPageClient() {
  const [selectedService, setSelectedService] = useState<ServiceKey | "">("");

  return (
    <>
      <Suspense fallback={null}>
        <ServiceQuerySync onSync={setSelectedService} />
      </Suspense>
      <ContactSection
        showHeader={false}
        selectedService={selectedService}
        onChangeService={setSelectedService}
      />
    </>
  );
}
