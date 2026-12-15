module

public import EpsNetsAnalysis.Transversals.Proof17.Sides

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {V A : Type} [AddCommGroup V] [Module ℝ V] [FiniteDimensional ℝ V]
  {W : Submodule ℝ V} {L : List (V →ₗ[ℝ] ℝ)} {w : A → V →ₗ[ℝ] ℝ} {U : Finset A}

/-- 在二维子空间上，任两条直线只交于零。 -/
structure Pencil (W : Submodule ℝ V) (L : List (V →ₗ[ℝ] ℝ))
    (w : A → V →ₗ[ℝ] ℝ) (U : Finset A) : Prop where
  dim : Module.finrank ℝ W = 2
  origin : Reads L Set.univ ({0} : Set V)
  plane : Reads L Set.univ W
  mem : ∀ i ∈ U, w i ∈ L
  unit : ∀ i ∈ U, ∃ a ∈ W, w i a = 1
  pair : ∀ i ∈ U, ∀ j ∈ U, i ≠ j → ∀ r s : ℝ, ∃ a ∈ W, w i a = r ∧ w j a = s
  unique : ∀ i ∈ U, ∀ j ∈ U, i ≠ j → ∀ a ∈ W, w i a = 0 → w j a = 0 → a = 0

variable {i j k : A}

omit [FiniteDimensional ℝ V] in
theorem Pencil.reduce (P : Pencil W L w U) (hi : i ∈ U) (hj : j ∈ U) (hk : k ∈ U)
    (ij : i ≠ j) (ik : i ≠ k) (jk : j ≠ k) :
    ∃ a b : ℝ, ∀ x ∈ W, side (w i x) * side (w j x) * side (w k x) =
      b * side (w i x) + a * side (w j x) - (a*b) * side (w k x) := by
  obtain ⟨y,t,f,g⟩ := P.pair i hi j hj ij 1 0
  obtain ⟨z,u,m,n⟩ := P.pair i hi j hj ij 0 1
  have y0 : w k y ≠ 0 := by
    intro q
    have b := P.unique j hj k hk jk y t g q
    simp [b] at f
  have z0 : w k z ≠ 0 := by
    intro q
    have b := P.unique i hi k hk ik z u m q
    simp [b] at n
  refine ⟨side (w k y),side (w k z),fun x hx => ?_⟩
  have eq : x = (w i x) • y + (w j x) • z := by
    apply sub_eq_zero.mp
    apply P.unique i hi j hj ij _ (W.sub_mem hx (W.add_mem (W.smul_mem _ t) (W.smul_mem _ u)))
    · simp [m,f]
    simp [n,g]
  have rel : w k x = w k y * w i x + w k z * w j x := by
    calc
      _ = w k ((w i x) • y + (w j x) • z) := congrArg (w k) eq
      _ = _ := by simp only [map_add,map_smul,smul_eq_mul];ring
  rw [rel,reduce_side y0 z0]

def word (W : Submodule ℝ V) (w : A → V →ₗ[ℝ] ℝ) (S : Finset A) (x : V) :=
  off W x * ∏ i ∈ S, side (w i x)

theorem peel (S : Finset A) : S = ∅ ∨ ∃ i T, i ∉ T ∧ S = insert i T := by
  rcases eq_empty_or_nonempty S with h|⟨i,u⟩
  · exact .inl h
  exact .inr ⟨i,S.erase i,notMem_erase _ _,(insert_erase u).symm⟩

theorem Pencil.one (P : Pencil W L w U) (hi : i ∈ U) :
    cells L (word W w {i}) = 0 := by
  have f : word W w {i} = (fun x => test (W : Set V) x * side (w i x)) := by
    funext x
    by_cases t : x = 0
    · simp [t,word,side_zero]
    simp [word,off,test,t]
  obtain ⟨a,u,h⟩ := P.unit i hi
  rw [f]
  exact balanced (P.mem _ hi) (whole W) P.plane ⟨a,u,by rw [h];norm_num⟩
    ⟨-a,W.neg_mem u,by rw [map_neg,h];norm_num⟩

theorem Pencil.two (P : Pencil W L w U) (hi : i ∈ U) (hj : j ∈ U) (ij : i ≠ j) :
    cells L (word W w {i,j}) = 0 := by
  have f : word W w {i,j} =
      (fun x => test (W : Set V) x * (side (w i x) * side (w j x))) := by
    funext x
    by_cases t : x = 0
    · simp [t,word,side_zero]
    simp [word,off,test,t,ij]
  rw [f]
  exact balanced_two P.plane (P.mem _ hi) (P.mem _ hj) (P.pair _ hi _ hj ij)

/-- 任意无重复的符号单项式在穿孔平面上的交错和都为零。 -/
theorem Pencil.cancel (P : Pencil W L w U) (S : Finset A) (s : S ⊆ U) :
    cells L (word W w S) = 0 := by
  induction S using Finset.strongInductionOn with
  | _ S ih =>
    rcases peel S with rfl|⟨i,T,it,rfl⟩
    · rw [show word W w ∅ = off W from by ext;simp [word],off_val P.plane P.origin,P.dim]
      norm_num
    obtain ⟨hi,u⟩ := insert_subset_iff.mp s
    rcases peel T with rfl|⟨j,B,jb,rfl⟩
    · exact P.one hi
    obtain ⟨hj,r⟩ := insert_subset_iff.mp u
    obtain ⟨ij,ib⟩ := not_or.mp (mt mem_insert.mpr it)
    rcases peel B with rfl|⟨k,D,kd,rfl⟩
    · exact P.two hi hj ij
    obtain ⟨hk,d⟩ := insert_subset_iff.mp r
    obtain ⟨ik,di⟩ := not_or.mp (mt mem_insert.mpr ib)
    obtain ⟨jk,dj⟩ := not_or.mp (mt mem_insert.mpr jb)
    obtain ⟨a,b,h⟩ := P.reduce hi hj hk ij ik jk
    have eq : word W w (insert i (insert j (insert k D))) =
        b • word W w (insert i D) + a • word W w (insert j D) -
          (a*b) • word W w (insert k D) := by
      funext x
      simp only [word,Pi.sub_apply,Pi.add_apply,Pi.smul_apply,smul_eq_mul,prod_insert it,
        prod_insert jb,prod_insert kd,prod_insert di,prod_insert dj]
      by_cases t : x ∈ W
      · linear_combination off W x * (∏ l ∈ D, side (w l x)) * (h x t)
      simp [off,t,flag]
    have f : insert i D ⊂ insert i (insert j (insert k D)) := by
      apply ssubset_iff.mpr
      exact ⟨j,by simp [Ne.symm ij,dj],by grind⟩
    have g : insert j D ⊂ insert i (insert j (insert k D)) := by
      exact ssubset_iff.mpr ⟨i,by simp [ij,di],by grind⟩
    have t : insert k D ⊂ insert i (insert j (insert k D)) := by
      exact ssubset_iff.mpr ⟨i,ib,by grind⟩
    rw [eq,map_sub,map_add,map_smul,map_smul,map_smul,ih _ f (f.1.trans s),ih _ g (g.1.trans s),
        ih _ t r]
    simp

end
end EpsNets3D.Transversals.Records.Fan
