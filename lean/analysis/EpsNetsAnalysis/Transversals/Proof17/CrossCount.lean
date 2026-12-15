module

public import EpsNetsAnalysis.Transversals.Proof17.Separation

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

def into (v : A → Space 3) (U : Finset A) (x : A) := (U ∩ nb v x).card

theorem across_sum (v : A → Space 3) (S T : Finset A) :
    ∑ i ∈ S, into v T i = ∑ j ∈ T, into v S j := by
  have r (U : Finset A) (x : A) : into v U x = ∑ i ∈ U, if i ∈ nb v x then 1 else 0 := by
    simp [into]
  simp_rw [r]
  rw [sum_comm]
  exact sum_congr rfl fun _ _ => sum_congr rfl fun _ _ => if_congr rev rfl rfl

theorem missing (v : A → Space 3) (m : x ∈ S) :
    (S ∩ far v x).card + (into v S x + 1) = S.card := by
  have t := card_sdiff_add_card_inter S (insert x (nb v x))
  rw [inter_insert_of_mem m,card_insert_of_notMem (fun q => nself v x (mem_inter.mp q).2)] at t
  have e : S ∩ far v x = S \ insert x (nb v x) := by ext;simp [far]
  rw [e];exact t

theorem parts_deg (v : A → Space 3) (x y : A) :
    (nb v y).card = into v (nb v x) y + into v (far v x) y +
      (if x ∈ nb v y then 1 else 0) := by
  have u := card_sdiff_add_card_inter (nb v y) (insert x (nb v x))
  have e : nb v y \ insert x (nb v x) = far v x ∩ nb v y := by ext;simp [far,and_comm,and_assoc]
  rw [e] at u
  unfold into
  by_cases h : x ∈ nb v y
  · rw [inter_insert_of_mem h,card_insert_of_notMem (fun q => nself v x (mem_inter.mp q).2),
      inter_comm (nb v y)] at u
    rw [ite_eq_left h]
    omega
  rw [inter_insert_of_notMem h,inter_comm (nb v y)] at u
  rw [ite_eq_right h]
  omega

theorem Whole.ring_deg (s : Whole v) (g : General v univ) (m : 4 ≤ Fintype.card A)
    (h : y ∈ nb v x) : (nb v y).card = 3 + into v (far v x) y := by
  rw [parts_deg v x y,ite_eq_left (rev.mp h),into,s.two g m (rev.mp h)]
  omega

theorem split_sum (v : A → Space 3) (x : A) (f : A → ℕ) :
    (∑ i, f i) = f x + (∑ i ∈ nb v x, f i) + ∑ i ∈ far v x, f i := by
  rw [← sum_add_sum_compl (insert x (nb v x)),sum_insert (nself _ _)]
  rfl

theorem Whole.total (s : Whole v) (g : General v univ) (m : 4 ≤ Fintype.card A)
    (e : points v univ = univ) (x : A) :
    4*(nb v x).card + 2*(∑ i ∈ nb v x, into v (far v x) i) +
      (∑ i ∈ far v x, into v (far v x) i) + 12 = 6*Fintype.card A := by
  have t := degree_sum g m e
  rw [split_sum v x] at t
  have l := sum_congr (s₁:=nb v x) rfl (fun i h => s.ring_deg g m h)
  have b (i) (h : i ∈ far v x) :
      (nb v i).card = into v (nb v x) i + into v (far v x) i := by
    rw [parts_deg v x i,ite_eq_right (mt rev.mpr (in_far.mp h).2),add_zero]
  rw [l,sum_congr rfl b,sum_add_distrib,sum_const,smul_eq_mul,sum_add_distrib,
    across_sum v (far v x) (nb v x)] at t
  omega

end
end EpsNets3D.Transversals.Records.Small
