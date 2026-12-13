module

public import EpsNetsAnalysis.Transversals.Slots.Approach
public import EpsNetsAnalysis.Transversals.Slots.Infimum
public import EpsNetsAnalysis.Transversals.RankUpper.Sharp

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav Filter Topology
variable {I : Type} [Fintype I] {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x : I → H} {m n B t d D : ℕ} {c : Bool}

def gaps (H : Type) [NormedAddCommGroup H] [InnerProductSpace ℝ H] (t : ℕ) (c : Bool) : Set ℝ :=
  {y | ∃ (I : Type) (_ : Fintype I) (_ : Nonempty I) (x : I → H),
    Valid x ∧ Function.Injective x ∧
    (if t=0 then gap (Eucl x) else sosGap (Eucl x) t c)=y}

theorem bounds_equal (H : Type) [NormedAddCommGroup H] [InnerProductSpace ℝ H]
    (g : 1 ≤ t) (c : Bool) :
    upperBounds (gaps H t c)=upperBounds (gaps H 0 false) := by
  have u : t ≠ 0 := by omega
  ext b
  constructor
  · rintro w _ ⟨I,F,N,x,p,r,rfl⟩
    rw [ite_eq_left rfl]
    have f : sosGap (Eucl x) t c ≤ b :=
      w (show sosGap (Eucl x) t c ∈ gaps H t c from ⟨I,F,N,x,p,r,ite_eq_right u⟩)
    have v := (positive_gap g p.solvable c).trans_le f
    by_contra! k
    rw [gap,lt_div_iff₀ (zero_lt_one.trans_le p.solvable.one)] at k
    obtain ⟨n,l,z,E,j,h,i,_,_,q,m⟩ := approach p r g c
      ((lt_div_iff₀ v).mpr ((mul_comm ..).trans_lt k))
    let : NeZero n := ⟨l.ne'⟩
    have a : sosGap (Eucl z) t c ≤ b :=
      w (show sosGap (Eucl z) t c ∈ gaps H t c from
        ⟨I × Fin n,inferInstance,inferInstance,z,h,j,ite_eq_right u⟩)
    rw [sosGap,div_le_iff₀ (zero_lt_one.trans_le (h.solvable.one.trans (lp_sos g h.solvable c))),
      i] at a
    have e := (lt_div_iff₀ v).mp ((q.sos_le g).trans_lt m)
    linarith
  rintro w _ ⟨I,F,N,x,p,r,rfl⟩
  rw [ite_eq_right u]
  exact (gap_compare g p.solvable c).trans (w (show gap (Eucl x) ∈ gaps H 0 false from
    ⟨I,F,N,x,p,r,ite_eq_left rfl⟩))

variable [FiniteDimensional ℝ H]

theorem gap_bounded (H : Type) [NormedAddCommGroup H] [InnerProductSpace ℝ H]
    [FiniteDimensional ℝ H] : BddAbove (gaps H 0 false) := by
  refine ⟨(kiss H:ℝ),?_⟩
  rintro _ ⟨I,F,N,x,p,_,rfl⟩
  rw [ite_eq_left rfl]
  exact p.gap_le

theorem gap_ne (H : Type) [NormedAddCommGroup H] [InnerProductSpace ℝ H] [Nontrivial H]
    (t : ℕ) (c : Bool) : (gaps H t c).Nonempty := by
  obtain ⟨x,p⟩ := exists_ne (0:H)
  exact ⟨_,Unit,inferInstance,inferInstance,fun _ => x,fun _ => p,fun _ _ _ => rfl,rfl⟩

/-- 固定任何正松弛层数后，全体欧氏实例的最坏间隙仍然等于原 LP 的最坏间隙。 -/
theorem fixed_gap (H : Type) [NormedAddCommGroup H] [InnerProductSpace ℝ H]
    [FiniteDimensional ℝ H] [Nontrivial H] (g : 0 < t) (c : Bool) :
    sSup (gaps H t c) = sSup (gaps H 0 false) := by
  have u := bounds_equal H g c
  have q := isLUB_csSup (gap_ne H 0 false) (gap_bounded H)
  have v : IsLUB (gaps H t c) (sSup (gaps H 0 false)) := by
    change IsLeast (upperBounds _) _
    rw [u];exact q
  exact (v.csSup_eq (gap_ne H t c))

theorem euclidean_upper [Nonempty I] (p : Valid x) (c : Bool) :
    level (Eucl x) c ^ 2 ≤ 2068^2 * (Fintype.card I * kiss H) :=
  (upper_square p.solvable.pos p.solvable c).trans
    (Nat.mul_le_mul_left _ (Nat.mul_le_mul_left _ p.kissing))

end
end EpsNets3D.Transversals.Rank
