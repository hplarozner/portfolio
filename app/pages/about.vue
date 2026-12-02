<template>
  <div class="min-h-screen bg-background text-foreground py-24 px-6 lg:px-12 max-w-5xl mx-auto">
    <h1 class="text-5xl lg:text-6xl font-bold tracking-tight mb-12">About Me</h1>

    <div class="grid md:grid-cols-2 gap-8 mb-16">
      <img
        src="https://images.unsplash.com/photo-1444777392508-0e9ef97f5575?w=600&q=80"
        alt="About image 1"
        class="rounded-2xl object-cover h-64 md:h-auto"
      />
      <img
        src="https://images.unsplash.com/photo-1470770867371-51610606c2ac?w=600&q=80"
        alt="About image 2"
        class="rounded-2xl object-cover h-64 md:h-auto"
      />
      <img
        src="https://images.unsplash.com/photo-1504198393437-55ab99097e73?w=600&q=80"
        alt="About image 3"
        class="rounded-2xl object-cover h-64 md:h-auto"
      />
      <img
        src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80"
        alt="About image 4"
        class="rounded-2xl object-cover h-64 md:h-auto"
      />
    </div>

    <p class="text-lg text-muted leading-relaxed mb-8">
      Hey there, I'm John Doe - a passionate developer, avid writer, and a connoisseur of awesome design.
      Welcome to my corner of the digital world!
    </p>

    <p class="text-lg text-muted leading-relaxed mb-8">
      Since the early days of my journey, I've been captivated by the art of crafting exceptional digital
      experiences. As a developer, I thrive on turning lines of code into functional and elegant solutions.
      My goal is to not just create software, but to build digital marvels that seamlessly merge form and function.
    </p>

    <div class="flex flex-wrap gap-4 pt-8">
      <a
        href="https://github.com/example"
        target="_blank"
        class="px-5 py-2.5 border border-default rounded-lg text-sm font-medium text-muted hover:text-primary hover:border-primary transition-colors"
      >
        GitHub
      </a>
      <a
        href="https://linkedin.com/in/example"
        target="_blank"
        class="px-5 py-2.5 border border-default rounded-lg text-sm font-medium text-muted hover:text-primary hover:border-primary transition-colors"
      >
        LinkedIn
      </a>
      <a
        href="mailto:hello@example.com"
        class="px-5 py-2.5 border border-default rounded-lg text-sm font-medium text-muted hover:text-primary hover:border-primary transition-colors"
      >
        Email
      </a>
    </div>
  </div>
</template>