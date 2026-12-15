module

public import EpsNetsAnalysis.Transversals.Remaining.HullOrder

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

def points (v : I → Space 3) (S : Finset I) :=
  S.filter fun i => ∃ a : Score, ∀ k ∈ S, k ≠ i → a (v k) < a (v i)

theorem points_sub (v : I → Space 3) (S : Finset I) : points v S ⊆ S :=
  filter_subset ..

theorem points_mono {v : I → Space 3} {T : Finset I} (e : T ⊆ S) :
    ∀ i ∈ points v S, i ∈ T → i ∈ points v T := by
  intro i h t
  obtain ⟨a,p⟩ := (mem_filter.mp h).2
  exact mem_filter.mpr ⟨t,a,fun k u => p k (e u)⟩

def SeenBy (R : I → J → Prop) (v : I → Space 3) :=
  ∀ j, ∃ (a : Score) (t : ℝ), ∀ i, R i j ↔ t < a (v i)

variable {v : I → Space 3} [Fintype I]

theorem SeenBy.ranked (s : SeenBy R v) (e : Function.Injective v) (j : J) :
    ∃ a : Score, Function.Injective (fun i => a (v i)) ∧
      ∀ i k, R i j → a (v i) ≤ a (v k) → R k j := by
  obtain ⟨b,t,g⟩ := s j
  obtain ⟨a,h,r⟩ := order_score e b
  refine ⟨a,r,fun i k q l => (g k).mpr (((g i).mp q).trans_le ?_)⟩
  exact le_of_not_gt (fun z => l.not_gt (h k i z))

theorem SeenBy.meets (s : SeenBy R v) (e : Function.Injective v) :
    ∀ S j, met R S j → met R (points v S) j := by
  rintro S j ⟨i,m,t⟩
  obtain ⟨a,g,h⟩ := s.ranked e j
  obtain ⟨w,k,d⟩ := exists_max_image S (fun l => a (v l)) ⟨i,m⟩
  exact ⟨w,mem_filter.mpr ⟨k,a,fun b u n =>
    lt_of_le_of_ne (d b u) (fun l => n (g l))⟩,h i w t (d i m)⟩

def SeenBy.shell (s : SeenBy R v) (e : Function.Injective v) : Shell R :=
  ⟨points v,points_sub v,s.meets e,fun h => points_mono h⟩

end
end EpsNets3D.Transversals.Records
