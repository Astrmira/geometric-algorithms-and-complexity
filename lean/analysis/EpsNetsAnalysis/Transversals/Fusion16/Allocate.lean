module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section

namespace EpsNets3D.Transversals.Fusion16
noncomputable section
open scoped Classical
open Finset

open Real Nav

variable {I J A B X U V W Y : Type} {n d k m : ℕ} {u : Bool} {a b H F Z : ℝ}


variable [Fintype I] [Fintype A] {R : I → J → Prop} {w : I → ℝ}

def Lim (R : I → J → Prop) (w : I → ℝ) := ∀ j,1 ≤ load R w j

theorem clipping (g : ∀ i,0 ≤ w i) (h : Lim R w) :
    Feasible R (fun i => min (w i) 1) := by
  have a (i) := le_min (g i) zero_le_one
  refine ⟨a,fun _ => min_le_right ..,fun j => ?_⟩
  by_cases b : ∃ i,R i j ∧ 1 ≤ w i
  · obtain ⟨i,r,e⟩ := b
    exact (min_eq_right e).ge.trans (single_le_sum (f:=fun i => min (w i) 1)
      (fun i _ => a i) (mem_filter.mpr ⟨mem_univ _,r⟩))
  refine (h j).trans_eq (sum_congr rfl ?_)
  intro i l
  exact (min_eq_left (not_le.mp (fun m => b ⟨i,(mem_filter.mp l).2,m⟩)).le).symm

theorem total_le (g : ∀ i,0 ≤ w i) (h : Lim R w) : lp R ≤ ∑ i,w i :=
  (clipping g h).lp_le.trans (sum_le_sum fun _ _ => min_le_left ..)

def allocate (f : I → A) (w : I → ℝ) (y : A) :=
  ∑ i, if f i=y then w i else 0

omit [Fintype A] in
theorem payment (g : ∀ i,0 ≤ w i) (f : I → A) (y : A) : 0 ≤ allocate f w y :=
  sum_nonneg fun i _ => by split; exact g _; exact le_rfl

theorem allocated (f : I → A) (w : I → ℝ) : ∑ y,allocate f w y = ∑ i,w i := by
  unfold allocate
  rw [sum_comm]
  simp

theorem balance (D : A → B → Prop) (f : I → A) (w : I → ℝ) (j : B) :
    load D (allocate f w) j = load (D ∘ f) w j := by
  unfold load allocate
  rw [sum_comm]
  rw [sum_filter (s:=univ) (p:=fun i => (D ∘ f) i j)]
  apply sum_congr rfl
  intro i _
  rw [sum_ite_eq]
  simp

omit [Fintype A] in
theorem transfer (f : I → A) (w : I → ℝ) (g : ∀ i,0 ≤ w i) (i : I) :
    w i ≤ allocate f w (f i) := by
  have t : w i = if f i=f i then w i else 0 := by simp
  exact t.le.trans (single_le_sum (f:=fun j => if f j=f i then w j else 0)
    (fun j _ => by split; exact g _;exact le_rfl) (mem_univ i))

omit [Fintype A] in
theorem load_push {T : I → B → Prop} (g : ∀ i,0 ≤ w i) {j : J} {k : B}
    (h : ∀ i, R i j → T i k) : load R w j ≤ load T w k :=
  sum_le_sum_of_subset_of_nonneg
    (fun i m => mem_filter.mpr ⟨mem_univ _,h i (mem_filter.mp m).2⟩) (fun i _ _ => g i)

end
end EpsNets3D.Transversals.Fusion16
