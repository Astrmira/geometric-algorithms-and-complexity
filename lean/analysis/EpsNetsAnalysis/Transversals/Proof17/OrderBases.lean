module

public import EpsNetsAnalysis.Transversals.Proof17.Exchange

@[expose] public section
namespace EpsNets3D.Transversals.Records.Gale
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Stair
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {o : Space 3}
  {S T U Q : Finset A} {x y z : A} {w u : A → ℝ}

omit [Fintype A] [DecidableEq A] in
theorem separate_linear {B : Type} (S : Finset B) (w : B → (A → ℝ) →ₗ[ℝ] ℝ)
    (l : ∀ i ∈ S, ∃ x, w i x ≠ 0) :
    ∃ c, ∀ i ∈ S, w i c ≠ 0 := by
  induction S using Finset.induction_on with
  | empty => exact ⟨0,by simp⟩
  | @insert i S n ih =>
    obtain ⟨a,h⟩ := ih fun j e => l j (mem_insert_of_mem e)
    by_cases k : w i a = 0
    · obtain ⟨b,u⟩ := l i (mem_insert_self ..)
      have y : ∀ᶠ t : ℝ in 𝓝 0, ∀ j ∈ S, w j (a+t • b) ≠ 0 := by
        refine (eventually_all_finset S).mpr fun j m => ?_
        have e : Continuous (fun t : ℝ => w j a + t*w j b) := by fun_prop
        have q : (fun t : ℝ => w j a + t*w j b) 0 ≠ 0 := by simpa using h j m
        simpa only [map_add,map_smul,smul_eq_mul] using e.continuousAt.eventually_ne q
      obtain ⟨r,q,p⟩ := ((y.filter_mono (nhdsWithin_le_nhds (s:=Set.Ioi 0))).and
        (show ∀ᶠ r : ℝ in 𝓝[>] 0, 0 < r from self_mem_nhdsWithin)).exists
      refine ⟨a+r • b,fun j m => ?_⟩
      rcases mem_insert.mp m with rfl|d
      · rw [map_add,map_smul,k,zero_add,smul_eq_mul];exact mul_ne_zero p.ne' u
      exact q j d
    exact ⟨a,fun j m => (mem_insert.mp m).elim (fun r => r ▸ k) (h j)⟩

def weights (i : Bases v o) := i.property.2.choose

omit [DecidableEq A] in
theorem mix (i : Bases v o) : Mix v o i.val (weights i) := i.property.2.choose_spec

def price (c : A → ℝ) (i : Bases v o) := ∑ x, weights i x * c x

def cost (i : Bases v o) : (A → ℝ) →ₗ[ℝ] ℝ where
  toFun c := price c i
  map_add' c p := by simp [price,mul_add,sum_add_distrib]
  map_smul' r c := by simp [price,mul_sum,mul_left_comm]

theorem objective (v : A → Space 3) (o : Space 3) :
    ∃ c, Function.Injective (price (v:=v) (o:=o) c) := by
  let S := (univ : Finset (Bases v o × Bases v o)).filter fun x => x.1 ≠ x.2
  let w (t : Bases v o × Bases v o) := cost t.1 - cost t.2
  have l (t) (b : t ∈ S) : ∃ c, w t c ≠ 0 := by
    obtain ⟨i,j⟩ := t
    have n : i ≠ j := (mem_filter.mp b).2
    have q : ¬i.val ⊆ j.val := fun e => n (Subtype.ext
      (eq_of_subset_of_card_le e (by rw [i.property.1,j.property.1])))
    obtain ⟨x,d⟩ := sdiff_nonempty.mpr q
    obtain ⟨p,r⟩ := mem_sdiff.mp d
    refine ⟨fun y => if y=x then 1 else 0,?_⟩
    simp [w,cost,price,(mix j).off r,((mix i).in_pos x |>.mp p).ne']
  obtain ⟨c,u⟩ := separate_linear S w l
  exact ⟨c,fun i j e => Classical.byContradiction fun n =>
    u (i,j) (mem_filter.mpr ⟨mem_univ _,n⟩) (sub_eq_zero.mpr e)⟩

end
end EpsNets3D.Transversals.Records.Gale
