module

public import EpsNetsAnalysis.Transversals.Congruent.Centers
public import EpsNetsAnalysis.Transversals.Grid.Real
public import EpsNetsAnalysis.Transversals.Shallow.Lifts

@[expose] public section

namespace EpsNets3D.Transversals.UnitBall
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {K d i s t : ℕ}

open Grid
variable {z : Cell} {r : Label}

abbrev Allowed (δ : ℝ) := {c : Point // c.2.1^2+c.2.2^2 = 1 ∧
    sqDist common c < 1 ∧ sqDist common c < δ^2}

def unit (closed : Bool) (c p : Point) :=
  sqDist p c < 1 ∨ (closed = true ∧ sqDist p c = 1)

def localUnit (δ : ℝ) (closed : Bool) (c : Allowed δ) (p : Point) := unit closed c.val p

theorem unit_rep (k : 1 ≤ K) (d : ℕ) (b : Bool) : Represents (unit b) d (unitSite K d) := by
  intro z e
  refine ⟨unitCenter K d z,?_⟩
  intro r m
  obtain ⟨a,g⟩ := unit_compare k m e
  exact ⟨fun f => by
    by_contra ne
    exact (g ne).not_ge (f.elim le_of_lt (fun y => y.2.le)),fun h => Or.inl (a h)⟩

theorem local_rep {δ : ℝ} (p : 0 < δ) (d : ℕ) (b : Bool) :
    ∃ x, Represents (localUnit δ b) d x := by
  obtain ⟨K,u⟩ := exists_nat_gt (1/δ)
  have k0 : 0 < (K:ℝ) := (by positivity : 0 < 1/δ).trans u
  have k : 1 ≤ K := by exact_mod_cast (show 0 < (K:ℝ) from k0)
  have v : 1/(3*K) < δ := by
    rw [div_lt_iff₀ (by positivity)]
    rw [div_lt_iff₀ p] at u
    linarith
  have w : 1/(3*K:ℝ) ≤ 1 :=
    (div_le_one (by positivity)).mpr (by linarith [(Nat.one_le_cast.mpr k : (1:ℝ) ≤ K)])
  refine ⟨unitSite K d,?_⟩
  intro z e
  have h := center_dist k d z
  let a : Allowed δ := ⟨unitCenter K d z,tangent k d z,h.trans_le
    (by simpa using pow_le_pow_left₀ (by positivity) w 2),
      h.trans_le (pow_le_pow_left₀ (by positivity) v.le 2)⟩
  refine ⟨a,?_⟩
  intro r m
  obtain ⟨yes,no⟩ := unit_compare k m e
  exact ⟨fun f => by
    by_contra ne
    exact (no ne).not_ge (f.elim le_of_lt (fun y => y.2.le)),fun y => Or.inl (yes y)⟩

theorem unit_lift (b : Bool) : Shallow.Lifted (unit b) 4 := by
  refine ⟨fun p => SampleBound.functional5 p.1 p.2.1 p.2.2 (p.1^2+p.2.1^2+p.2.2^2) 1,
    ![0,0,0,0,1],fun p => by simp [SampleBound.functional5],?_⟩
  intro c
  let w : Shallow.Vec 4 := ![2*c.1,2*c.2.1,2*c.2.2,-1,1-c.1^2-c.2.1^2-c.2.2^2]
  refine ⟨w,b,?_⟩
  intro p
  have eq : SampleBound.functional5 p.1 p.2.1 p.2.2 (p.1^2+p.2.1^2+p.2.2^2) 1 w
      = 1-sqDist p c := by simp [w,SampleBound.functional5,sqDist];ring
  rw [eq,unit]
  rw [sub_pos,sub_eq_zero]
  exact or_congr Iff.rfl (and_congr Iff.rfl eq_comm)

theorem local_lift (δ : ℝ) (b : Bool) : Shallow.Lifted (localUnit δ b) 4 := by
  obtain ⟨A,c,p,g⟩ := unit_lift b
  exact ⟨A,c,p,fun Q => g Q.val⟩

theorem theorem_A {δ t : ℝ} (p : 0 < δ) (h : 4 ≤ t) (b : Bool) :
    (∃ P : Finset Point, P.Nonempty ∧ (P.card:ℝ) ≤ 3*t*lg t ∧
      ∀ N, StrongNet (localUnit δ b) (1/t) P N → t/8*lg t ≤ N.card) ∧
    ((t/8*lg t:ℝ):EReal) ≤ extremalStrongNetSize (localUnit δ b) (1/t) ∧
    ((t/8*lg t:ℝ):EReal) ≤ extremalStrongNetSize (unit b) (1/t) ∧
    extremalStrongNetSize (unit b) (1/t) ≤ (Shallow.upper 4 t:EReal) := by
  have localHard := real_lower h (R := localUnit δ b) fun j _ => local_rep p j b
  have unrestricted := real_lower h (R := unit b) fun j _ => ⟨_,unit_rep (K := 1) (by decide) j b⟩
  have q : 0 < 1/t := one_div_pos.mpr (by linarith)
  obtain ⟨P,n,_,g⟩ := unrestricted
  refine ⟨localHard,?_,extremal_from_strict q n g,(unit_lift b).extremal (by decide) (by linarith)⟩
  obtain ⟨V,v,_,c⟩ := localHard
  exact extremal_from_strict q v c

end
end EpsNets3D.Transversals.UnitBall
