<script setup lang="ts">


const voteStore = useVoteStore()
</script>

<template>
  <div class="p-6 max-w-2xl mx-auto">
    <h1 class="text-2xl font-bold mb-6 text-center">Election Results 📊</h1>

    <div v-if="voteStore.totalVotes === 0" class="text-center text-gray-500">
      No votes yet.
    </div>

    <div v-else class="space-y-3">
      <div v-for="p in voteStore.sortedParties" :key="p.id"
        class="p-4 rounded-xl shadow bg-white flex justify-between items-center">
        
        <span class="font-medium">{{ p.name }}</span>
        <span class="text-gray-600">
          {{ ((p.votes / voteStore.totalVotes) * 100).toFixed(1) }}%
        </span>
      </div>
    </div>

    <div class="mt-6 text-center">
      <NuxtLink to="/" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
        Back to Home
      </NuxtLink>
    </div>
  </div>
</template>
