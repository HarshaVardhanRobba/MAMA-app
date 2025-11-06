"use client";

import {
  UserButton,
  useOrganizationList,
  useOrganization,
} from "@clerk/nextjs";

export default function UserMenu() {
  const { organizationList } = useOrganizationList();
  const { setActive } = useOrganization();

  return (
    <UserButton
      afterSignOutUrl="/"
      appearance={{
        elements: {
          avatarBox: {
            width: "2rem",
            height: "2rem",
          },
        },
      }}
    >
      {/* 👇 Inject custom dropdown menu items here */}
      <UserButton.Dropdown>
        <UserButton.DropdownHeading>My Organizations</UserButton.DropdownHeading>

        {organizationList?.map((org) => (
          <UserButton.DropdownLink
            key={org.organization.id}
            label={org.organization.name}
            onClick={() => setActive({ organization: org.organization.id })}
          />
        ))}

        <UserButton.DropdownSeparator />

        <UserButton.DropdownLink label="Create Organization" href="/onboarding" />
        <UserButton.DropdownLink label="Manage Account" href="/user" />
        <UserButton.DropdownSignOut />
      </UserButton.Dropdown>
    </UserButton>
  );
}
