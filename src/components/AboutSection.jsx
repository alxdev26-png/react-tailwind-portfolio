import { Code, User, Briefcase} from "lucide-react"

export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            {" "}
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center ">
                    About <span className="text-primary">Me</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3>Desarrollador web - Front End</h3>
                        <p className="text-muted-foreground">
                            Soy sadoasihfaskfnso sadfihso hd sadhaso jasd adskan  
                            asdkhah asdaskbn dsakn  khasdkha kh aksd iohq  sandos qpk ckna
                            asñdk jas sadjhna oijd aoijadj aihqgfghconqqojpasf ao psordf

                        </p>
                        <p className="text-muted-foreground">
                            sfsafsafsafsaf as gasg sags asg as ggqg rv vxncvq  hgyeqwtqg a y ag
                            safas w qg q oashdo qougdwsjb bdiuqasodiohdoih asdihhofqpocj0 pqcpciokn
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button"> Ponerse en Contacto </a>
                            <a href="" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors-duration-300"> 
                                Descargar CV 
                            </a>

                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-6">
                        <div className=" gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Code className="h-6 w-6 text-primary"/>
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg"> Web Development</h4>
                                    <p className="text-muted-foreground">
                                        Creando responsive website and web applications with modern frameworks.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className=" gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <User className="h-6 w-6 text-primary"/>
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg"> UI/UX Design</h4>
                                    <p className="text-muted-foreground">
                                        Creando responsive website and web applications with modern frameworks.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className=" gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Briefcase  className="h-6 w-6 text-primary"/>
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg"> Project Manage</h4>
                                    <p className="text-muted-foreground">
                                        Creando responsive website and web applications with modern frameworks.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}