import { auth } from "@/auth.config"
import Title from "@/components/ui/title/Title";
import { redirect } from "next/navigation";


const ProfilePage = async () => {

    const session = await auth();

    if(!session?.user){
        redirect('/')
    }
    
    return (
        <div>
            <Title title="Profile"></Title>
            <pre>
                {
                    JSON.stringify(session, null, 2)
                }
            </pre>
            <h3 className="text-3xl mb-10">{session.user.role}</h3>
        </div>
    )
}

export default ProfilePage;
