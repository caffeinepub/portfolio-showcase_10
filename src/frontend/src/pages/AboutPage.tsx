import { Camera, Award, Users, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            About Me & Team
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Passionate photographers dedicated to capturing life's most precious moments
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div className="aspect-square rounded-lg overflow-hidden bg-muted">
              <img
                src="/assets/generated/portrait-1.dim_600x800.png"
                alt="Photographer"
                className="w-full h-full object-cover"
                draggable="false"
                onContextMenu={(e) => e.preventDefault()}
              />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4 text-foreground">
                My Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  With over 10 years of experience in professional photography, I've had the privilege 
                  of capturing thousands of special moments for clients around the world.
                </p>
                <p>
                  My journey began with a simple passion for visual storytelling, which has evolved 
                  into a full-service photography business specializing in weddings, portraits, 
                  products, and architectural photography.
                </p>
                <p>
                  Every photograph tells a story, and my mission is to help you preserve your most 
                  cherished memories in stunning, timeless images that you'll treasure forever.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="font-serif text-3xl font-bold text-center mb-12 text-foreground">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Camera,
                title: 'Excellence',
                description: 'Committed to delivering the highest quality photography',
              },
              {
                icon: Heart,
                title: 'Passion',
                description: 'Driven by love for visual storytelling and artistry',
              },
              {
                icon: Users,
                title: 'Collaboration',
                description: 'Working closely with clients to bring their vision to life',
              },
              {
                icon: Award,
                title: 'Professionalism',
                description: 'Maintaining the highest standards in every project',
              },
            ].map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center p-4 bg-accent/10 rounded-full mb-4">
                  <value.icon className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-muted/30 rounded-lg p-8 md:p-12">
          <h2 className="font-serif text-3xl font-bold text-center mb-12 text-foreground">
            Meet the Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Lead Photographer',
                role: 'Creative Director',
                image: '/assets/generated/portrait-1.dim_600x800.png',
              },
              {
                name: 'Assistant Photographer',
                role: 'Wedding Specialist',
                image: '/assets/generated/portrait-2.dim_600x800.png',
              },
              {
                name: 'Photo Editor',
                role: 'Post-Production',
                image: '/assets/generated/portrait-1.dim_600x800.png',
              },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="aspect-square rounded-lg overflow-hidden mb-4 bg-muted">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    draggable="false"
                    onContextMenu={(e) => e.preventDefault()}
                  />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="text-muted-foreground text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
