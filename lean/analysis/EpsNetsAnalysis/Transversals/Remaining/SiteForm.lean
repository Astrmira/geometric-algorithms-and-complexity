module

public import EpsNetsAnalysis.Transversals.Navigation.Euclid

@[expose] public section
namespace EpsNets3D.Transversals.FreeSites
open Finset Nav
open scoped Classical
noncomputable section

open Filter Topology
variable {I : Type} {d : ℕ} {v : I → Space d} {S T : Finset I}

abbrev Form (d : ℕ) := Space d × ℝ

def eval (a : Form d) (x : Space d) := inner ℝ a.1 x + a.2

theorem eval_add (a b : Form d) (x : Space d) :
    eval (a+b) x = eval a x + eval b x := by
  simp only [eval,Prod.fst_add,Prod.snd_add,inner_add_left];ring

theorem eval_smul (a : Form d) (c : ℝ) (x : Space d) :
    eval (c • a) x = c*eval a x := by
  simp [eval,real_inner_smul_left,mul_add]

theorem eval_ct (a : Form d) : Continuous (eval a) := by
  unfold eval;fun_prop

def trial (v : I → Space d) (S : Finset I) : Form d →ₗ[ℝ] (S → ℝ) where
  toFun a i := eval a (v i.val)
  map_add' a b := funext fun _ => eval_add a b _
  map_smul' c a := funext fun _ => eval_smul a c _

theorem vanish (v : I → Space d) (S : Finset I) (h : S.card ≤ d) :
    ∃ a : Form d, a ≠ 0 ∧ ∀ i ∈ S, eval a (v i) = 0 := by
  have n : ¬ Function.Injective (trial v S) := by
    intro f
    have k := LinearMap.finrank_le_finrank_of_injective f
    rw [Module.finrank_prod,Module.finrank_pi,Module.finrank_self,
      Fintype.card_coe,finrank_euclideanSpace,Fintype.card_fin] at k
    omega
  unfold Function.Injective at n
  push Not at n
  obtain ⟨a,b,k,g⟩ := n
  refine ⟨a-b,sub_ne_zero.mpr g,fun i u => ?_⟩
  change trial v S (a-b) ⟨i,u⟩ = 0
  rw [map_sub,k,sub_self];rfl

def General (v : I → Space d) (S : Finset I) :=
  ∀ T ⊆ S, T.card ≤ d+1 → ∀ f : I → ℝ, ∃ a : Form d, ∀ i ∈ T, eval a (v i) = f i

theorem General.inj {i k : I} (h : General v S) (p : 0 < d)
    (a : i ∈ S) (b : k ∈ S) (e : v i = v k) : i = k := by
  by_contra ne
  have l : ({i,k}:Finset I).card ≤ d+1 := by
    rw [card_insert_of_notMem (by simp [ne]),card_singleton]
    omega
  obtain ⟨u,x⟩ := h {i,k} (by intro z hz; simp only [mem_insert,mem_singleton] at hz;rcases hz with rfl|rfl <;> assumption) l (fun z => if z = i then 1 else 0)
  have g := x i (by simp)
  have r := x k (by simp)
  simp [e,Ne.symm ne] at g r
  linarith

end
end EpsNets3D.Transversals.FreeSites
