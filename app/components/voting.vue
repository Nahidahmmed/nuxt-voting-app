<script setup lang="ts">


const voteStore = useVoteStore()
const router = useRouter()

const handleVote = (id: number) => {
  const success = voteStore.vote(id)
  if (success) {
    router.push('/success')
  } else {
    router.push('/already-voted')
  }
}
</script>

<template>
  <div class="p-6 max-w-2xl mx-auto">
    <h1 class="text-2xl font-bold mb-6 text-center">University Election 🗳️</h1>
    
    <div class="space-y-3">
      <div v-for="p in voteStore.parties" :key="p.id"
        class="p-4 rounded-xl shadow cursor-pointer bg-white hover:bg-blue-50 flex justify-between items-center"
        @click="handleVote(p.id)">
        
        <span class="font-medium">{{ p.name }}</span>
      </div>
    </div>

    <div class="mt-6 text-center">
      <NuxtLink to="/results" class="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900">
        View Results
      </NuxtLink>
    </div>
  </div>
</template>
