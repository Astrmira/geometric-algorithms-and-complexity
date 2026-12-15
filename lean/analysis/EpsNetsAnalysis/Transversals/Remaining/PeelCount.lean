module

public import EpsNetsAnalysis.Transversals.Remaining.Peel

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {α β : Type} [DecidableEq α] {L : Finset α} {R : Finset β} {f : β → Finset α} {d n : ℕ}

def width (d : ℕ) : ℕ → ℕ
  | 0 => 2
  | n+1 => (d+1)*width d n

def quality (d : ℕ) : ℕ → ℕ
  | 0 => 1
  | n+1 => (d-1)*quality d n + 1

theorem width_two (d n : ℕ) : 2 ≤ width d n := by
  induction n with
  | zero => simp [width]
  | succ n ih => rw [width]; nlinarith

theorem double_count (h : ∀ b ∈ R, f b ⊆ L) :
    ∑ b ∈ R, (f b).card = ∑ a ∈ L, (R.filter fun b => a ∈ f b).card := by
  calc
    _ = ∑ b ∈ R, ∑ a ∈ L, if a ∈ f b then 1 else 0 := by
      refine sum_congr rfl fun b m => ?_
      rw [sum_boole,Nat.cast_id,filter_mem_eq_inter,inter_eq_right.mpr (h b m)]
    _ = _ := by rw [sum_comm]; simp [sum_boole]

structure Bounded (L : Finset α) (R : Finset β) (f : β → Finset α) (d : ℕ) : Prop where
  sub : ∀ b ∈ R, f b ⊆ L
  small : ∀ b ∈ R, (f b).card ≤ d
  bound : ∀ a ∈ L, (R.filter fun b => a ∈ f b).card ≤ d

theorem Bounded.peel (h : Bounded L R f d) : Bounded (L \ taken R f)
    (R \ singles R f) (fun b => f b \ taken R f) d := by
  refine ⟨fun b m => sdiff_subset_sdiff (h.sub b (mem_sdiff.mp m).1) (Subset.refl _),
    fun b m => (card_le_card sdiff_subset).trans (h.small b (mem_sdiff.mp m).1),?_⟩
  intro a m
  refine le_trans (card_le_card ?_) (h.bound a (mem_sdiff.mp m).1)
  intro b mb
  obtain ⟨r,q⟩ := mem_filter.mp mb
  exact mem_filter.mpr ⟨(mem_sdiff.mp r).1,(mem_sdiff.mp q).1⟩

theorem Bounded.twice (h : Bounded L R f d) (loc : Local R f (width d n)) :
    2*R.card ≤ d*L.card + (singles R f).card := by
  have w : ∑ b ∈ R, (f b).card ≤ d*L.card := by
    rw [double_count h.sub]
    simpa [mul_comm] using sum_le_sum h.bound
  have g : ∑ _b ∈ R, (2 : ℕ) ≤ ∑ b ∈ R, ((f b).card + if (f b).card=1 then 1 else 0) := by
    apply sum_le_sum
    intro b mb
    have r := loc {b} (singleton_subset_iff.mpr mb) (by
      simp only [card_singleton]; exact (width_two d n).trans' (by decide))
    simp only [card_singleton,singleton_biUnion] at r
    split <;> omega
  rw [sum_add_distrib,sum_boole,sum_const,smul_eq_mul,Nat.cast_id,mul_comm] at g
  unfold singles
  omega

theorem Bounded.charged (h : Bounded L R f d) (hd : 2 ≤ d) (loc : Local R f (width d n)) :
    quality d n * (2*R.card) ≤ quality d n * (d*L.card) + L.card := by
  induction n generalizing R L f with
  | zero =>
    have p : (singles R f).card ≤ L.card := by
      rw [← loc.ones (width_two d 0) (Subset.refl _)]
      apply card_le_card
      intro a m
      obtain ⟨b,mb,t⟩ := mem_biUnion.mp m
      exact h.sub b (mem_filter.mp mb).1 t
    have estimate := h.twice loc
    simp [quality]; omega
  | succ n ih =>
    have estimate := h.twice loc
    have ht : taken R f ⊆ L := by
      intro a m
      obtain ⟨b,mb,t⟩ := mem_biUnion.mp m
      exact h.sub b (mem_filter.mp mb).1 t
    have lr := loc.peel (width_two d n) h.small
    have sh : singles R f ⊆ R := filter_subset _ _
    have eq : (taken R f).card = (singles R f).card :=
      loc.ones (width_two _ _) (Subset.refl _)
    have prev := ih h.peel lr
    have v := card_sdiff_add_card_eq_card ht
    have u := card_sdiff_add_card_eq_card sh
    rw [eq] at v
    rw [quality]
    generalize quality d n = q at *
    have main : q * (2*R.card) + (q*(d-2)+1)*(singles R f).card ≤
        q * (d*L.card) + L.card := by
      rw [← u,← v]
      have eqd : d-2+2 = d := by omega
      conv_rhs => lhs; rhs; lhs; rw [← eqd]
      nlinarith only [prev,congrArg (fun e => q*e*(L \ taken R f).card) eqd]
    have hq : (d-1)*q+1 = q + (q*(d-2)+1) := by
      have ed : d-1 = d-2+1 := by omega
      rw [ed]; ring
    rw [hq]
    nlinarith only [main,Nat.mul_le_mul_left (q*(d-2)+1) estimate]

end
end EpsNets3D.Transversals.Stars
