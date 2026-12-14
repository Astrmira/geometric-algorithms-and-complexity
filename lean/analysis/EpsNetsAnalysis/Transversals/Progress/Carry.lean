module

public import EpsNetsAnalysis.Transversals.Progress.Split

@[expose] public section
namespace EpsNets3D.Transversals.MixedChecks
noncomputable section
open Finset Splits
open scoped Classical

-- 允许两边看见同一标签。为每个标签只指定一个读出方向。
theorem assign {V : Type} {A B : Finset V} {t : ℕ}
    (ha : t ≤ A.card) (hb : t ≤ B.card) (sz : 2*t ≤ (A ∪ B).card) :
    ∃ X ⊆ A, ∃ Y ⊆ B, Disjoint X Y ∧ X ∪ Y = A ∪ B ∧ t ≤ X.card ∧ t ≤ Y.card := by
  by_cases h : t ≤ (A \ B).card
  · exact ⟨A \ B,sdiff_subset,B,Subset.rfl,sdiff_disjoint,sdiff_union_self_eq_union,h,hb⟩
  · have aux : (A \ B).card ≤ t := by omega
    obtain ⟨X,dx,xa,eq⟩ := exists_subsuperset_card_eq (sdiff_subset : A \ B ⊆ A) aux ha
    have xy := xa.trans (subset_union_left (s₂:=B))
    have sub : (A ∪ B) \ X ⊆ B := by
      intro x hx
      obtain ⟨hx,hne⟩ := mem_sdiff.mp hx
      rcases mem_union.mp hx with u|u
      · by_contra ne
        exact hne (dx (mem_sdiff.mpr ⟨u,ne⟩))
      · exact u
    refine ⟨X,xa,(A ∪ B) \ X,sub,sdiff_disjoint.symm,union_sdiff_of_subset xy,eq.ge,?_⟩
    rw [card_sdiff_of_subset xy]
    omega

-- 每个三元校验的掩码依次指定两个端点及其异或位属于哪一边。
abbrev Mask := Bool × Bool × Bool

def mixed (s : Mask) := s.1 ≠ s.2.2 ∨ s.2.1 ≠ s.2.2

def read (s : Mask) (x y : Bool) : Bool :=
  xor (xor (s.1 && x) (s.2.1 && y)) (s.2.2 && xor x y)

def flip (s : Mask) : Mask := (!s.1,!s.2.1,!s.2.2)

theorem same (s : Mask) (x y : Bool) : read s x y = read (flip s) x y := by
  rcases s with ⟨a,b,c⟩
  cases a <;> cases b <;> cases c <;> cases x <;> cases y <;> rfl

theorem one (s : Mask) (h : mixed s) (b : Bool) :
    ∃ a : Bool × Bool, read s a.1 a.2 = b := by
  rcases s with ⟨u,v,z⟩
  cases u <;> cases v <;> cases z <;> cases b <;> simp [mixed] at h <;> decide

variable {V : Type} {r : ℕ}

def signature (s : Fin r → Mask) (e : Fin r × Bool → V) (x : V → Bool) (i : Fin r) :=
  read (s i) (x (e (i,false))) (x (e (i,true)))

theorem all_signatures (s : Fin r → Mask) (e : Fin r × Bool → V)
    (mix : ∀ i, mixed (s i)) (disjoint : Function.Injective e) :
    Function.Surjective (signature s e) := by
  intro b
  choose a h using fun i => one (s i) (mix i) (b i)
  let g : Fin r × Bool → Bool := fun z => if z.2 then (a z.1).2 else (a z.1).1
  refine ⟨Function.extend e g (fun _ => false),?_⟩
  funext i
  unfold signature
  rw [disjoint.extend_apply,disjoint.extend_apply]
  exact h i

-- 剩余图论输入是最优解和主变量赋值之间的双向读取。签名实现不再是额外假设。
theorem lower {D E : Type} {score : D → E → ℕ} {top n M t a k : ℕ}
    (size : M = 6*n) (seen : n ≤ 20*t) (assigned : 2*t ≤ 5*a+2*k)
    (expansion : a ≤ 16*k) (matching : k ≤ 5*r)
    (s : Fin r → Mask) (e : Fin r × Bool → V)
    (mix : ∀ i, mixed (s i)) (disjoint : Function.Injective e)
    (left : D → Fin r → Bool) (right : E → Fin r → Bool)
    (upper : ∀ d c, score d c ≤ top)
    (decode : ∀ d c, score d c = top → ∃ x, left d = signature s e x ∧
        right c = signature (fun i => flip (s i)) e x)
    (encode : ∀ x, ∃ d c, score d c = top ∧ left d = signature s e x)
    (rows : Finset D) (cover : Represents score top rows) :
    2 ^ ((M + 24599) / 24600) ≤ rows.card := by
  refine formula_rows size seen assigned expansion matching left right upper ?_ ?_ rows cover
  · intro d c att
    obtain ⟨x,h,g⟩ := decode d c att
    rw [h,g]
    funext i
    exact same _ _ _
  · intro b
    obtain ⟨x,h⟩ := all_signatures s e mix disjoint b
    exact h ▸ encode x

end
end EpsNets3D.Transversals.MixedChecks
