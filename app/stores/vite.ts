import { defineStore } from 'pinia'

export const useVoteStore = defineStore('vote', {
  state: () => ({
    parties: [
      { id: 1, name: "Party A", votes: 0 },
      { id: 2, name: "Party B", votes: 0 },
      { id: 3, name: "Party C", votes: 0 },
      { id: 4, name: "Party D", votes: 0 },
      { id: 5, name: "Party E", votes: 0 },
      { id: 6, name: "Party F", votes: 0 },
      { id: 7, name: "Party G", votes: 0 },
      { id: 8, name: "Party H", votes: 0 },
      { id: 9, name: "Party I", votes: 0 }
    ],
    hasVoted: false,
    votedPartyId: null as number | null
  }),
  getters: {
    totalVotes: (state) => state.parties.reduce((sum, p) => sum + p.votes, 0),
    sortedParties: (state) => {
      return [...state.parties].sort((a, b) => b.votes - a.votes)
    },
    partyPercentages: (state) => {
      const total = state.parties.reduce((sum, p) => sum + p.votes, 0)
      return state.parties.map(p => ({
        ...p,
        percent: total > 0 ? ((p.votes / total) * 100).toFixed(1) : "0.0"
      }))
    }
  },
  actions: {
    vote(partyId: number) {
      if (this.hasVoted) return false
      const party = this.parties.find(p => p.id === partyId)
      if (party) {
        party.votes++
        this.hasVoted = true
        this.votedPartyId = partyId
        return true
      }
      return false
    }
  }
})
