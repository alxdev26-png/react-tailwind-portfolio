import { Mail, Phone, MapPin,Linkedin, Github, Instagram, Send } from "lucide-react"
import { cn } from "../lib/utils"
import {useToast} from "@/hooks/use-toast"
import { useState } from "react"


export const ContactSection = () =>{


    const{toast}= useToast()

    const[isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = (e) =>{

        e.preventDefault()
        setIsSubmitting(true)

        setTimeout(() =>{
            toast({
                title: "¡Mensaje enviado!",
                description: "Gracias por su mensaje. Respondere lo mas antes posible"
            })
            setIsSubmitting(false)
        }, 1500)

        
    }

    return(
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                Ponerme en  
                <span className="text-primary"> Contacto</span>
            </h2>

            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto"> 
                ¿Tienes un proyecto en mente o quieres colaborarlo? Sientete libre de tratarlo
                Estoy abierto a conversar sobre nuevas oportunidades.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    
                    <h3 className="text-2xl font-semibold mb-6"> Solicitar Informacion</h3>
                    
                    <div className="space-y-6 justify-center">
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Mail className="h-6 w-6 text-primary" /> {" "}
                            </div>

                            <div >
                                <h4 className="font-medium">
                                    Correo
                                </h4>
                                <a href="mailto:alx.dev26@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                                    hello@gmail.com
                                </a>
                            </div>

                            

                        </div>
                        <div  className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Phone className="h-6 w-6 text-primary" /> {" "}
                            </div>

                            <div >
                                <h4 className="font-medium">
                                    Llamar
                                </h4>
                                <a href="tel:+51970727898" className="text-muted-foreground hover:text-primary transition-colors">
                                    +51 123 456 789
                                </a>
                            </div>
                            
                        </div>
                        <div  className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <MapPin className="h-6 w-6 text-primary" /> {" "}
                            </div>

                            <div >
                                <h4 className="font-medium">
                                    Location
                                </h4>
                                <a className="text-muted-foreground hover:text-primary transition-colors">
                                    Lima,Lima,Peru
                                </a>
                            </div>
                        </div>





                    </div>

                    <div className="pt-8">
                        <h4 className="font-medium mb-4"> Conecta conmigo</h4>
                        <div className="flex space-x-4 justify-center">
                            <a href="">
                                <Linkedin></Linkedin>
                            </a>
                            <a href="">
                                <Github></Github>
                            </a>
                            <a href="">
                                <Instagram></Instagram>
                            </a>
                            <a href="">
                                <Linkedin></Linkedin>
                            </a>
                        </div>
                    </div>
                    
                </div>

                <div className="bg-card p-8 rounded-lg shadow-xs" onSubmit={handleSubmit}>
                    <h3 className="text-2xl font-semibold mb-6">
                        Enviar un mensaje
                    </h3>
                    <form className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-2"> Tu nombre</label>
                            <input 
                                type="text" 
                                name="name" 
                                id="name"
                                required
                                className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" 
                                placeholder="Alexander Flores..."/>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-2"> 
                                Tu Correo</label>
                            <input 
                                type="email" 
                                name="email" 
                                id="email"
                                required
                                className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" 
                                placeholder="correo@gmail.com"/>
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium mb-2"> 
                                Tu mensaje</label>
                            <input 
                                type="text" 
                                name="message" 
                                id="message"
                                required
                                className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" 
                                placeholder="Hola me gustaria hablar sobre..."/>
                        </div>

                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className={cn("cosmic-button w-full flex items-center justify-center gap-2")}>
                            {isSubmitting ? "Enviando.." : "Enviar Mensaje"}
                            <Send size="16"></Send>                            
                        </button>

                    </form>
                </div>



            </div>
        </div>

    </section>
    )
}