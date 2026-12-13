module

public import EpsNetsAnalysis.Transversals.Slots.Portion
public import EpsNetsAnalysis.Transversals.Navigation.Packing

@[expose] public section

namespace EpsNets3D.Transversals.Rank.Seven
noncomputable section
open scoped Classical
open Finset


open Nav
variable {d t n m : ℕ} {i j : Fin 7} {a b c : ℤ}

def X : Fin 7 → ℤ := ![10,6,-2,-9,-9,-2,6]
def Y : Fin 7 → ℤ := ![0,8,10,4,-4,-10,-8]
def score (i j : Fin 7) := 2*(X i*X j+Y i*Y j)-((X i)^2+(Y i)^2)
def R (i j : Fin 7) := 0 < score i j
instance : DecidableRel R := fun i j => inferInstanceAs (Decidable (0 < score i j))

theorem x_bound : ∀ i,-10 ≤ X i ∧ X i ≤ 10 := by decide +kernel
theorem no_ties : ∀ i j,score i j ≠ 0 := by decide +kernel
theorem diagonal : ∀ i,R i i := by decide +kernel
theorem separate : ∀ i j, i ≠ j → ∃ k, R i k ∧ ¬R j k := by decide +kernel
theorem feasible : Solvable R := fun i => ⟨i,diagonal i⟩

theorem rows (j : Fin 7) : (req R j).card = 3 := by
  have t : ∀ j,(univ.filter fun i => R i j).card = 3 := by decide +kernel
  convert t j using 2
  ext;simp

theorem cols : ∀ i,(univ.filter (R i)).card=3 := by decide +kernel

theorem cols_bound (i : Fin 7) :
    (@Finset.filter (Fin 7) (R i) (fun u => Classical.propDecidable (R i u)) univ).card ≤ 3 := by
  convert (cols i).le using 2
  ext;simp

theorem optimum : opt R=3 := by
  have b : ∀ j, R 0 j ∨ R 2 j ∨ R 4 j := by decide +kernel
  have u : Cover R {0,2,4} := by
    intro j
    simpa using b j
  have l := u.opt_le
  have e : ({0,2,4} : Finset (Fin 7)).card=3 := by decide +kernel
  rw [e] at l
  obtain ⟨S,h,f⟩ := feasible.attains
  have y := cardinal_lower cols_bound h
  rw [Fintype.card_fin] at y
  omega

theorem fractional : lp R=7/3 := by
  have u : Feasible R (fun _ => 1/3) := by
    refine ⟨by intro;norm_num,by intro;norm_num,fun j => ?_⟩
    change 1 ≤ ∑ _i ∈ req R j,(1:ℝ)/3
    rw [sum_const,rows];norm_num
  have h := u.lp_le
  obtain ⟨w,g,e⟩ := feasible.optimal
  have l := degree_bound g 3 cols_bound
  rw [Fintype.card_fin,e] at l
  simp only [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul,Nat.cast_ofNat] at h
  push_cast at l
  linarith

end
end EpsNets3D.Transversals.Rank.Seven
