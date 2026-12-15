module

public import EpsNetsAnalysis.Transversals.Remaining.BandTables

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

variable {M t : ℕ} [NeZero M] [NeZero t]

def Integral (p : Pt) : Prop := ∃ x y z : ℤ, p = ((x:ℝ),(y:ℝ),(z:ℝ))

structure Board (F : Index M t → Pt) : Prop where
  integer : ∀ u, Integral (F u)
  inj : Function.Injective F
  single : ∀ i : Fin M, Plays F (fun u => u.1 = i)
  pair : ∀ i j : Fin M, ∀ l u v w : Fin t, i ≠ j → l ≤ u → v ≤ w →
    (∃ x, Both i j l u v w x) → Plays F (Both i j l u v w)
  shield : ∀ B : Ball, Quiet F B → ∀ x y, B.contains (F x) → B.contains (F y) → x.1 = y.1

omit [NeZero M] [NeZero t] in
theorem integral_sites {L H : ℕ} (l : 0 < L) (h : 0 < H) (u : Index M t) :
    Integral (imagePt M t (L:ℝ)⁻¹ (H:ℝ)⁻¹ ((H:ℝ)*L^2) u) := by
  let i : ℤ := u.1.val
  let a : ℤ := u.2.val
  let d : ℤ := L
  refine ⟨d^2*i+d*a, H*(d^2*i^2+2*d*i*a),d^2*i^3+3*d*i^2*a+16*M*a^2,?_⟩
  have xl : (0:ℝ) < L := by exact_mod_cast l
  have xh : (0:ℝ) < H := by exact_mod_cast h
  simp only [i,a,d,imagePt,Function.comp_apply,stretch,base,site,K0,Prod.mk.injEq]
  push_cast
  refine ⟨?_,?_,?_⟩ <;> field_simp

omit [NeZero M] in
theorem distinct_sites {S z h : ℝ} (s : 0 < S) (x : 0 < z) (y : 0 < h)
    (f : RowTests M t z h) : Function.Injective (imagePt M t z h S) := by
  rintro ⟨i,a⟩ ⟨j,b⟩ e
  obtain ⟨B,v⟩ := (f j).play s y ⟨(j,0),rfl⟩
  have u : i = j := (v (i,a)).mp (by change B.contains (imagePt M t z h S (i,a));rw [e];exact (v _).mpr rfl)
  subst j
  have g := congrArg Prod.fst e
  simp only [imagePt,Function.comp_apply,stretch,base,site] at g
  have a0 := mul_left_cancel₀ (mul_pos s y).ne' g
  have a1 := mul_left_cancel₀ x.ne' (add_left_cancel a0)
  have e1 : a.val = b.val := by exact_mod_cast a1
  rw [Fin.ext e1]

theorem exists_board (hM : 3 ≤ M) : ∃ F : Index M t → Pt, Board F := by
  obtain ⟨L,H,l,h,rows,pairs,shield⟩ :=
    ((rows_near (M:=M) (t:=t)).and ((pairs_near (M:=M) (t:=t)).and (shields_near (M:=M) (t:=t)))).pick
  have s : 0 < (H:ℝ)*L^2 := by positivity
  have y : 0 < (H:ℝ)⁻¹ := by positivity
  refine ⟨imagePt M t (L:ℝ)⁻¹ (H:ℝ)⁻¹ ((H:ℝ)*L^2),
    integral_sites l h,distinct_sites s (by positivity) y rows,fun i => (rows i).play s y ⟨(i,0),rfl⟩,
    fun i j l u v w a b c => (pairs i j l u v w a b c).play s y,?_⟩
  rintro B q ⟨i,a⟩ ⟨j,b⟩ x w
  by_contra d
  rcases lt_or_gt_of_ne d with g|g
  · exact one_row s hM shield B q g x w
  exact one_row s hM shield B q g w x

end
end EpsNets3D.Transversals.Bands
