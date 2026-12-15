module

public import EpsNetsAnalysis.Transversals.Remaining.Faces
public import Mathlib.Data.Finset.Max
public import Mathlib.Tactic.Choose

@[expose] public section
namespace EpsNets3D.Transversals.Ternary
open Finset

-- 遇到相同数位就命中当前层。两端可自行选择是否命中。
def step (i j : D) : ℕ := if i = j then 1 else 0
def earned (a : D → Bool) (x i : D) := bit (a i) + step i x

def Safe (a b c d e : Layer) : Prop :=
  ∀ (x y z u v w : D),
    (u = x → b z y x = true) → (y = v → c z x y = true) →
    (w = z → e x v z = true) →
    earned (a z y) x u + step y v + earned (d x v) z w ≤ 2

private theorem maximum (a b : D → Bool) (x : D) :
    ∃ r : D, (∀ u, (u = x → b x = true) → earned a x u ≤ r.val) ∧
      ∃ u, (u = x → b x = true) ∧ earned a x u = r.val := by
  classical
  let C := univ.filter (fun u : D => u = x → b x = true)
  have ne : C.Nonempty := by
    have z : ∃ u : D, u ≠ x := by fin_cases x <;> decide
    obtain ⟨u,h⟩ := z
    exact ⟨u,mem_filter.mpr ⟨mem_univ _,fun e => (h e).elim⟩⟩
  obtain ⟨u,m,upper⟩ := exists_max_image C (earned a x) ne
  have top : earned a x u < 3 := by unfold earned bit step; split_ifs <;> decide
  exact ⟨⟨_,top⟩,fun i hi => upper i (mem_filter.mpr ⟨mem_univ _,hi⟩),
    u, (mem_filter.mp m).2, rfl⟩

-- 各条局部路径均取可实现的最大命中数，所以可以从中间层向两边独立拼接。
theorem heights (a b : Layer) :
    ∃ f : Cube, (∀ z, Admits (f z) (a z) (b z)) ∧
      ∀ z x y, ∃ u, (u = x → b z y x = true) ∧ earned (a z y) x u = (f z x y).val := by
  choose f up get using fun z x y => maximum (a z y) (b z y) x
  refine ⟨f,fun z y => ⟨?_,?_⟩,get⟩
  · intro i j ne
    exact (Nat.le_add_right _ _).trans (up z j y i fun eq => (ne eq).elim)
  · intro i yes
    have h := up z i y i (fun _ => yes)
    simp [earned,step] at h
    omega

theorem at_most (a b c d e : Layer) (h : Safe a b c d e) :
    area a b + center c + area d e ≤ 74 := by
  obtain ⟨f,fok,fw⟩ := heights a b
  obtain ⟨g,gok,bw⟩ := heights d e
  refine parity fok gok (fun z x => ⟨?_,?_⟩)
  · intro y v ne
    obtain ⟨u,pu,hu⟩ := fw z x y
    obtain ⟨w,pw,hw⟩ := bw x z v
    have p := h x y z u v w pu (fun e => (ne e).elim) pw
    simpa [hu,hw,step,ne] using p
  · intro y hy
    obtain ⟨u,pu,hu⟩ := fw z x y
    obtain ⟨w,pw,hw⟩ := bw x z y
    have p := h x y z u y w pu (fun _ => hy) pw
    rw [hu,hw,show step y y = 1 by simp [step]] at p
    omega

def freeCount (a b c d e : Layer) := area a b + center c + area d e

-- 对每对内字，首尾层都尽可能保留未选点，故只需核对 729 对内字。
def test (a b c d e : Layer) : Bool :=
  decide (∀ x y z u v w : D,
    (u = x → b z y x = true) → (y = v → c z x y = true) →
    (w = z → e x v z = true) →
    earned (a z y) x u + step y v + earned (d x v) z w ≤ 2)

theorem test_iff (a b c d e : Layer) :
    test a b c d e = true ↔ Safe a b c d e := by
  unfold test Safe
  exact decide_eq_true_iff

end EpsNets3D.Transversals.Ternary
