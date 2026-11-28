import Shell from"@/components/Shell";
import{GUEST_PROFILE}from"@/lib/perms";
export default function L({children}){return<Shell profile={GUEST_PROFILE}>{children}</Shell>}
