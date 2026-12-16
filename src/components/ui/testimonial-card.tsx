import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Card, CardContent, CardHeader } from "./card";

const TestimonialCard = ({
    companyLogo = "",
    caseTitle = "",
    text,
    avatar = "",
    author,
    designation,
    className = ""
}) => {
    return (
        <Card className={cn("h-full col-span-5 flex flex-col justify-between items-start gap-16 hover:shadow-lg transition-shadow", className)}>
            <CardHeader>
                {caseTitle ? <h3 className="text-lg font-semibold">{caseTitle}</h3> : companyLogo ? <div className="h-6 w-[120px] rounded bg-[#F4F4F7] text-xs text-muted-foreground">Marca</div> : null}
            </CardHeader>
            <CardContent className="flex flex-col gap-10 max-w-[313px]">
                <p className="">
                    {text}
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                    <Avatar className="w-[46px] h-[46px]">
                        
                        <AvatarFallback className="bg-muted text-foreground">
                            {author.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-medium text-black">
                            {author}
                        </p>
                        <p className="text-muted-foreground">
                            {designation}
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default TestimonialCard;