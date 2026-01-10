import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageSquare, PlusCircle } from "lucide-react";

const posts = [
  {
    author: "Ana P.",
    avatar: "https://picsum.photos/seed/user1/40/40",
    initials: "AP",
    time: "2 horas atrás",
    title: "Meu filho falou a primeira frase em inglês!",
    content: "Gente, só pra compartilhar minha alegria! Hoje meu filho de 4 anos falou 'more milk, please' na hora do café! Estou usando o método há 3 semanas. Incrível!",
    comments: 12,
  },
  {
    author: "Carlos S.",
    avatar: "https://picsum.photos/seed/user2/40/40",
    initials: "CS",
    time: "5 horas atrás",
    title: "Dica para a rotina do banho",
    content: "Uma coisa que funcionou aqui foi usar os nomes dos brinquedos de banho em inglês. 'Where is the yellow duck?'. Ele amou a brincadeira!",
    comments: 8,
  },
  {
    author: "Juliana M.",
    avatar: "https://picsum.photos/seed/user3/40/40",
    initials: "JM",
    time: "1 dia atrás",
    title: "Dúvida sobre o bônus de erros comuns",
    content: "Olá pessoal! Estava lendo o bônus sobre erros e fiquei com uma dúvida sobre corrigir ou não a pronúncia. Alguém já passou por isso? Como lidaram?",
    comments: 5,
  },
];


export default function CommunityPage() {
  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline text-primary">Comunidade LinguaCasa</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Um espaço para conectar, compartilhar dicas e tirar dúvidas com outros pais que estão na mesma jornada que você.
          </p>
        </div>

        <div className="flex gap-4 mb-8">
            <Input placeholder="Comece uma nova conversa..." />
            <Button variant="accent">
                <PlusCircle className="mr-2 h-4 w-4" />
                Postar
            </Button>
        </div>

        <div className="space-y-6">
            {posts.map((post, index) => (
                <Card key={index} className="shadow-md">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Avatar>
                                <AvatarImage src={post.avatar} />
                                <AvatarFallback>{post.initials}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{post.author}</p>
                                <p className="text-sm text-muted-foreground">{post.time}</p>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="text-xl mb-2 font-headline">{post.title}</CardTitle>
                        <p className="text-foreground/80">{post.content}</p>
                    </CardContent>
                    <CardFooter>
                        <Button variant="ghost" size="sm">
                            <MessageSquare className="mr-2 h-4 w-4" />
                            {post.comments} Comentários
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
