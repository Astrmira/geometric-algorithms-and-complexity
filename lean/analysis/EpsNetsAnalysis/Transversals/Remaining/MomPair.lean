module

public import EpsNetsAnalysis.Transversals.Remaining.MomBulk
public import EpsNetsAnalysis.Transversals.Remaining.DrawProfile

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

open IntervalCheck

def pairCount (r k : ℕ) (z : ℝ) :=
  ((r+3+(k+2)).choose 3:ℝ) * (basis (r+k+2) (r+2) z + basis (r+k+2) (r+1) z)

theorem pairCount_eq (r k : ℕ) (z : ℝ) :
    pairCount r k z =
      ((r+3+(k+2)).choose (r+3):ℝ) * (
       (((r:ℝ)+3)*(k+2)*(k+1)/6) * z^(r+2)*(1-z)^k +
       (((r:ℝ)+3)*(r+2)*(k+2)/6) * z^(r+1)*(1-z)^(k+1)) := by
  simp only [pairCount,basis,show r+k+2-(r+2) = k by omega,
    show r+k+2-(r+1) = k+1 by omega]
  rw [mul_add,mul_left_comm _ (z^(r+2)*(1-z)^k),mul_left_comm _ (z^(r+1)*(1-z)^(k+1)),
    triple_first,triple_second]
  ring

theorem pair_pow (r k : ℕ) (z : ℝ) :
    pairTerm (k+2) (fun x => x^r) z =
      (pairCount r k z/2) / ((r+3+(k+2)).choose (r+3):ℝ) / (((r:ℝ)+1)*(r+2)) := by
  have p : 0 < ((r+3+(k+2)).choose (r+3):ℝ) :=
    Nat.cast_pos.mpr (Nat.choose_pos (by omega))
  rw [pairCount_eq,pairTerm,first_pow,zeroth_pow,Nat.add_sub_cancel]
  push_cast
  field_simp
  ring

theorem beta_power (r t : ℕ) (ht : 2 ≤ t) (x : ℝ) :
    beta t (fun z => z^r) x = profile t (r+3) x / (((r:ℝ)+1)*(r+2)) := by
  obtain ⟨k,rfl⟩ := Nat.exists_eq_add_of_le' ht
  rw [beta,bulk_pow,pair_pow,pair_pow]
  simp only [profile,facet,show r+3+(k+2)-3 = r+k+2 by omega,
    show r+3-1 = r+2 by omega,show r+3-2 = r+1 by omega,pairCount]
  ring

end
end EpsNets3D.Transversals.Records
