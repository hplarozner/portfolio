<template>
  <div class="min-h-screen bg-background text-foreground py-12 px-4 lg:px-8 max-w-4xl mx-auto">
    <div class="mb-12">
      <h1 class="text-3xl font-bold">Contact Me</h1>
      <p class="text-muted">Get in touch — I'd love to hear from you.</p>
    </div>

    <div class="grid lg:grid-cols-2 gap-12">
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div>
          <label class="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            required
            class="w-full border border-default rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors"
            placeholder="Your name"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            required
            class="w-full border border-default rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Subject</label>
          <input
            type="text"
            required
            class="w-full border border-default rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors"
            placeholder="Project inquiry"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Message</label>
          <textarea
            required
            rows="6"
            class="w-full border border-default rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors"
            placeholder="Tell me about your project..."
          ></textarea>
        </div>
        <button
          type="submit"
          class="w-full px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors shadow-lg hover:shadow-xl"
        >
          Send Message
        </button>
      </form>

      <div class="space-y-6">
        <div class="p-6 border rounded-2xl bg-card">
          <h3 class="text-lg font-bold mb-4">Let's connect</h3>
          <p class="text-muted mb-6">
            I'm currently available for freelance work and full-time opportunities.
            Feel free to reach out for project collaborations or just to say hello.
          </p>
          <div class="space-y-4">
            <a
              href="mailto:itsralphdev@gmail.com"
              class="flex items-center gap-4 p-4 border rounded-xl hover:bg-muted transition-colors group"
            >
              <span class="text-primary group-hover:text-primary-hover">
                <i-lucide-mail class="w-5 h-5" />
              </span>
              <div>
                <div class="font-medium">itsralphdev@gmail.com</div>
                <div class="text-xs text-muted">Email me directly</div>
              </div>
            </a>
            <!-- <a
              href="https://linkedin.com/in/example"
              target="_blank"
              class="flex items-center gap-4 p-4 border rounded-xl hover:bg-muted transition-colors group"
            >
              <span class="text-primary group-hover:text-primary-hover">
                <i-lucide-linkedin class="w-5 h-5" />
              </span>
              <div>
                <div class="font-medium">LinkedIn</div>
                <div class="text-xs text-muted">linkedin.com/in/example</div>
              </div>
            </a> -->
            <a
              href="https://github.com/hplarozner"
              target="_blank"
              class="flex items-center gap-4 p-4 border rounded-xl hover:bg-muted transition-colors group"
            >
              <span class="text-primary group-hover:text-primary-hover">
                <i-lucide-github class="w-5 h-5" />
              </span>
              <div>
                <div class="font-medium">GitHub</div>
                <div class="text-xs text-muted">github.com/hplarozner</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const handleSubmit = () => {
  alert('Thank you for your message! I will get back to you soon.')
}
</script>