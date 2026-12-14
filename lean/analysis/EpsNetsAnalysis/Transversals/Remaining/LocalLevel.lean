module

public import EpsNetsAnalysis.Transversals.Remaining.ColumnCode

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ} {I : Type} {X : I → Point d} {f : I → Cube d h}
  {S : Finset I} {j : Level h}

def period (d : ℕ) := 8*d+2
def fan (d : ℕ) := (period d)^d
def binCode {d k : ℕ} (u : Cube d k) : Fin d → Fin (period d) :=
  fun i => ⟨(u i).val%period d,Nat.mod_lt _ (by unfold period;omega)⟩

def Class (d : ℕ) {h : ℕ} (j : Level h) (ρ : ℝ) :=
  (j.val = h ∨ ρ ≤ 16*(d:ℝ)*((2:ℝ)^j.val)^2) ∧
    (j.val = 0 ∨ 4*(d:ℝ)*((2:ℝ)^j.val)^2 < ρ)

theorem level_for (d h : ℕ) (ρ : ℝ) : ∃ j : Level h, Class d j ρ := by
  let good := fun i : ℕ => i = h ∨ ρ ≤ 16*(d:ℝ)*((2:ℝ)^i)^2
  have ex : ∃ i, good i := ⟨h,Or.inl rfl⟩
  let t := Nat.find ex
  have b : t ≤ h := Nat.find_min' ex (Or.inl rfl)
  refine ⟨⟨t,by omega⟩,Nat.find_spec ex,?_⟩
  change t = 0 ∨ 4*(d:ℝ)*((2:ℝ)^t)^2 < ρ
  by_cases z : t = 0
  · exact Or.inl z
  have m : t-1 < Nat.find ex := by change t-1 < t; omega
  have a : 16*(d:ℝ)*((2:ℝ)^(t-1))^2 < ρ :=
    lt_of_not_ge (fun h => Nat.find_min ex m (Or.inr h))
  have u : (2:ℝ)^t = 2^(t-1)*2 := by rw [← pow_succ,Nat.sub_add_cancel (by omega)]
  right; rw [u]; linarith

theorem ball_coordinate (D : 1 ≤ d) {x c : Point d} {L ρ : ℝ}
    (a : sqdist x c ≤ ρ) (b : ρ ≤ 16*(d:ℝ)*L^2) (p : 0 ≤ L) (i : Fin d) :
    |x i-c i| ≤ 4*d*L := by
  have l : (x i-c i)^2 ≤ sqdist x c :=
    single_le_sum (f:=fun i => (x i-c i)^2) (fun _ _ => sq_nonneg _) (mem_univ i)
  have g : 1 ≤ (d:ℝ) := by exact_mod_cast D
  have q : (x i-c i)^2 ≤ (4*(d:ℝ)*L)^2 := by
    linarith only [a,l,b,mul_le_mul_of_nonneg_right g
      (by positivity : 0 ≤ (d:ℝ)*L^2)]
  exact le_of_sq_le_sq (by rwa [sq_abs]) (by positivity)

theorem bin_close {x y : Point d} {w u : Cube d h} {k : Fin d}
    (a : Inside w x) (b : Inside u y) (p : (parent j w k).val < (parent j u k).val)
    (e : binCode (parent j w) = binCode (parent j u)) :
    8*(d:ℝ)*2^j.val < y k-x k := by
  have v : (parent j w k).val%period d = (parent j u k).val%period d :=
    congrArg Fin.val (congrFun e k)
  have m := gap_mod v p
  unfold period at m
  have z : (parent j w k).val+(8*(d:ℝ)+2) ≤ (parent j u k).val := by exact_mod_cast m
  have t := mul_le_mul_of_nonneg_right z (by positivity : 0 ≤ (2:ℝ)^j.val)
  linarith only [t,(parent_bounds a j k).2,(parent_bounds b j k).1,
    show 0 < (2:ℝ)^j.val by positivity]

theorem one_bin (D : 1 ≤ d) {x y c : Point d} {w u : Cube d h} {ρ : ℝ}
    (a : Inside w x) (b : Inside u y) (classed : Class d j ρ)
    (l : sqdist x c ≤ ρ) (r : sqdist y c ≤ ρ)
    (e : binCode (parent j w) = binCode (parent j u)) :
    parent j w = parent j u := by
  funext k
  rcases classed.1 with v|v
  · apply Fin.ext
    have l := (parent j w k).isLt
    have r := (parent j u k).isLt
    have size : (2:ℕ)^(h-j.val) = 1 := by rw [v,Nat.sub_self,pow_zero]
    omega
  · have q := abs_le.mp (ball_coordinate D l v (by positivity) k)
    have z := abs_le.mp (ball_coordinate D r v (by positivity) k)
    apply Fin.ext
    rcases lt_trichotomy (parent j w k).val (parent j u k).val with t|t|t
    · linarith [bin_close a b t e]
    · exact t
    · linarith [bin_close b a t e.symm]

end
end EpsNets3D.Transversals.GridEntropy
