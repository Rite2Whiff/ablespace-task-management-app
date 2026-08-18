"use client";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/authContext";
import { Pyramid } from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const { googleAuth } = useAuth();
  const router = useRouter();

  useEffect(() => {
    function handleGoogleResponse(response) {
      googleAuth(response.credential);
      router.push("/dashboard");
    }

    const checkGoogle = setInterval(() => {
      if (window.google) {
        console.log("Google is now available");

        clearInterval(checkGoogle);

        window.google.accounts.id.initialize({
          client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
          callback: handleGoogleResponse,
        });
      }
    }, 100);

    return () => clearInterval(checkGoogle);
  }, [googleAuth, router]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center ">
      <div className="flex justify-center flex-col items-center w-96 border border-black-200 rounded-lg p-6 gap-6 ">
        <div className="flex gap-2 items-center">
          <div className="w-[24px] h-[24px] bg-[#171717] rounded-lg flex justify-center items-center">
            <Pyramid color="#fff" height={16} width={16} />
          </div>
          <h3 className="font-sans text-sm font-semibold leading-none tracking-normal">
            Pyramid
          </h3>
        </div>
        <div>
          <div className="flex flex-col items-center justify-center gap-1/5">
            <h2 className="font-sans text-xl font-semibold leading-none tracking-normal text-center">
              Let&apos;s get back on track
            </h2>
            <p className="font-sans text-sm font-normal leading-normal tracking-normal text-center">
              Enter your email below to login to your account
            </p>
          </div>
          <div className="flex flex-col items-center justify-center m-7 gap-3 ">
            <Button
              className={
                "h-10 w-full rounded-full bg-[#171717] text-sm text-white"
              }
            >
              Continue as Guest
            </Button>
            <Button
              onClick={() => window.google.accounts.id.prompt()}
              id="buttonDiv"
              className={
                "h-10 w-full rounded-full bg-[#171717] text-sm text-white"
              }
            >
              Sign in with google
            </Button>
          </div>
        </div>
      </div>
      <div className="w-96 h-12 gap-2.5 flex justify-center mt-5">
        <p className="font-sans text-xs font-normal leading-normal tracking-normal text-center w-[208px] ">
          By clicking continue you agree to out <u>Terms of Service </u> and
          <u>Privacy Policy</u>
        </p>
      </div>
    </div>
  );
}
