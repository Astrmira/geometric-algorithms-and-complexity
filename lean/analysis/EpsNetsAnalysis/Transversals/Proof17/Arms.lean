module

public import EpsNetsAnalysis.Transversals.Proof17.Halves

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

theorem panel_values (v : ∀ p ∈ L, 0 < p.1) (l : 0 ≤ x) (r : x ≤ 1) (i D : ℕ) :
    (codeA i D L).val x = arm (panel D L) (((i:ℝ)+x)/80) ∧
    (codeB i D L).val x = bend (panel D L) (((i:ℝ)+x)/80) := by
  induction L with
  | nil => simp [codeA,codeB,arm,bend,panel,zeroth,first]
  | cons p L ih =>
    obtain ⟨a,b⟩ := ih (fun _ k => v _ (List.mem_cons_of_mem _ k))
    obtain ⟨w,u,h⟩ := local_tent (v p (by simp)) l r i
    have e : (pcost D p).val x = price D p := rfl
    have c : Continuous (fun x => price D p * canopy 40 p.1 x) :=
      continuous_const.mul (canopy_ct ..)
    simp only [codeA,codeB,val_add,val_mul,val_sub,val_direct,val_const,Nat.cast_ofNat,
      height_val,area_val,moment_val,a,b,e,arm,bend,panel,zeroth_add c (panel_ct ..),
      first_add c (panel_ct ..),zeroth_scale,first_scale,w,u,h]
    constructor <;> ring

def tailP (t z a b : ℝ) := (t*z^2+z)*a+((t*z)^2+2*t*z+2)*b
def lead (z : ℝ) :=
  z^3 * (startL^3 / 4 * (1+startL*z) + startL / 4 *
    (startL*arm f0 z + startL^2 * bend f0 z)) +
    tailP startL z (arm f1 z) (bend f1 z)
def rest (z : ℝ) := tailP splitL z
  (arm f2 z - arm f1 z) (bend f2 z - bend f1 z)

@[simp] theorem val_tail (t z a b : Piece) (x : ℝ) :
    (tailCode t z a b).val x = tailP (t.val x) (z.val x) (a.val x) (b.val x) := by
  simp [tailCode,tailP]

@[simp] theorem val_c (x : ℝ) : cCode.val x = startL := by simp [cCode,startL]
@[simp] theorem val_d (x : ℝ) : dCode.val x = splitL := by simp [dCode,splitL]

end
end EpsNets3D.Transversals.Records.Large
